// Local service using Socket.IO for real-time sync between devices
// with LocalStorage fallback for data persistence

import { io, Socket } from 'socket.io-client';

// Use dynamic server URL - SEMPRE usa o hostname atual (SOLUÇÃO SIMPLES)
const getServerURL = (): string => {
  const protocol = window.location.protocol;
  const hostname = window.location.hostname;
  
  console.log('[LocalService] ===== SIMPLE URL DETECTION =====');
  console.log('[LocalService] Hostname:', hostname);
  console.log('[LocalService] Protocol:', protocol);
  
  // SEMPRE usa o hostname/IP atual para o servidor
  // Se acessar via IP, usa esse IP. Se via localhost, usa localhost.
  const serverURL = `${protocol}//${hostname}:3001`;
  
  console.log('[LocalService] ✅ Server URL:', serverURL);
  console.log('[LocalService] ===================================');
  
  return serverURL;
};

// Server URL will be determined dynamically
let currentServerURL: string | null = null;

// Session management
let currentSessionCode: string | null = null;

// Function to detect server IP automatically with multiple strategies
async function detectServerIP(): Promise<string | null> {
  const currentHostname = window.location.hostname;
  
  console.log('[LocalService] Detecting server IP from:', currentHostname);
  
  // Strategy 1: If already on localhost, use localhost
  if (currentHostname === 'localhost' || currentHostname === '127.0.0.1') {
    console.log('[LocalService] Using localhost');
    return 'localhost';
  }
  
  // Strategy 2: If already on an IP, try that IP first
  if (currentHostname.match(/^\d+\.\d+\.\d+\.\d+$/)) {
    console.log('[LocalService] Testing current IP:', currentHostname);
    const isCurrentIPWorking = await testServerIP(currentHostname);
    if (isCurrentIPWorking) {
      return currentHostname;
    }
  }
  
  // Strategy 3: Try to get the actual network IP from WebRTC
  try {
    const networkIP = await getNetworkIP();
    if (networkIP) {
      console.log('[LocalService] Detected network IP via WebRTC:', networkIP);
      const isNetworkIPWorking = await testServerIP(networkIP);
      if (isNetworkIPWorking) {
        return networkIP;
      }
    }
  } catch (error) {
    console.log('[LocalService] WebRTC IP detection failed:', error);
  }
  
  // Strategy 4: Try common local IPs with parallel testing
  const commonIPs = [
    '192.168.1.1', '192.168.0.1',
    '192.168.1.100', '192.168.0.100',
    '192.168.1.107', '192.168.0.107',
    '192.168.1.254', '192.168.0.254',
    '10.0.0.1', '172.16.0.1',
    '192.168.2.1', '192.168.3.1'
  ];
  
  console.log('[LocalService] Testing common IPs in parallel...');
  
  // Test all IPs in parallel for faster detection
  const testPromises = commonIPs.map(async (ip) => {
    try {
      const isWorking = await testServerIP(ip);
      return isWorking ? ip : null;
    } catch (error) {
      return null;
    }
  });
  
  const results = await Promise.all(testPromises);
  const workingIP = results.find(ip => ip !== null);
  
  if (workingIP) {
    console.log('[LocalService] Server found at:', workingIP);
    return workingIP;
  }
  
  console.log('[LocalService] No server found in common IPs');
  return null;
}

// Test if a specific IP has the server running
async function testServerIP(ip: string): Promise<boolean> {
  try {
    const url = `http://${ip}:3001/health`;
    console.log('[LocalService] Testing:', url);
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);
    
    const response = await fetch(url, {
      method: 'GET',
      mode: 'cors',
      signal: controller.signal,
      headers: {
        'Cache-Control': 'no-cache'
      }
    });
    
    clearTimeout(timeoutId);
    
    if (response.ok) {
      console.log('[LocalService] ✅ Server responding at:', ip);
      return true;
    }
    
    return false;
  } catch (error) {
    console.log('[LocalService] ❌ Server not responding at:', ip);
    return false;
  }
}

// Get network IP using WebRTC (more reliable than fetch)
async function getNetworkIP(): Promise<string | null> {
  return new Promise((resolve) => {
    const pc = new RTCPeerConnection({
      iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
    });
    
    pc.createDataChannel('');
    pc.createOffer().then(offer => pc.setLocalDescription(offer));
    
    pc.onicecandidate = (event) => {
      if (event.candidate) {
        const candidate = event.candidate.candidate;
        const ipMatch = candidate.match(/([0-9]{1,3}(\.[0-9]{1,3}){3})/);
        if (ipMatch) {
          const ip = ipMatch[1];
          // Filter out localhost and private IPs that are not useful
          if (!ip.startsWith('127.') && !ip.startsWith('169.254.')) {
            console.log('[LocalService] WebRTC detected IP:', ip);
            pc.close();
            resolve(ip);
            return;
          }
        }
      }
    };
    
    // Timeout after 5 seconds
    setTimeout(() => {
      pc.close();
      resolve(null);
    }, 5000);
  });
}

// Start aggressive reconnection attempts with exponential backoff
function startReconnection() {
  if (isConnecting || reconnectAttempts >= maxReconnectAttempts) {
    console.log('[LocalService] Reconnection blocked:', {
      isConnecting,
      reconnectAttempts,
      maxReconnectAttempts
    });
    return;
  }
  
  console.log('[LocalService] ===== STARTING RECONNECTION =====');
  console.log('[LocalService] Current state:', {
    isConnecting,
    reconnectAttempts,
    maxReconnectAttempts,
    socketConnected: socket?.connected,
    socketId: socket?.id
  });
  console.log('[LocalService] Current location:', window.location.href);
  console.log('[LocalService] =================================');
  
  isConnecting = true;
  
  // Clear existing interval
  if (reconnectInterval) {
    clearInterval(reconnectInterval);
  }
  
  const attemptReconnection = async () => {
    console.log('[LocalService] ===== ATTEMPTING RECONNECTION =====');
    console.log('[LocalService] Attempt:', reconnectAttempts + 1);
    console.log('[LocalService] Socket state:', {
      exists: !!socket,
      connected: socket?.connected,
      id: socket?.id
    });
    
    if (socket && socket.connected) {
      console.log('[LocalService] ✅ Already connected, stopping reconnection');
      clearInterval(reconnectInterval!);
      reconnectInterval = null;
      isConnecting = false;
      return;
    }
    
    reconnectAttempts++;
    console.log(`[LocalService] Reconnection attempt ${reconnectAttempts}/${maxReconnectAttempts}`);
    
    if (reconnectAttempts >= maxReconnectAttempts) {
      console.log('[LocalService] ❌ Max reconnection attempts reached');
      clearInterval(reconnectInterval!);
      reconnectInterval = null;
      isConnecting = false;
      return;
    }
    
    try {
      console.log('[LocalService] 🔍 Detecting server IP...');
      // Try to detect new server IP
      const detectedIP = await detectServerIP();
      console.log('[LocalService] Detected IP result:', detectedIP);
      
      if (detectedIP) {
        console.log('[LocalService] ✅ Server detected at:', detectedIP);
        // Update SERVER_URL and reconnect
        const newURL = `${window.location.protocol}//${detectedIP}:3001`;
        console.log('[LocalService] 🔗 Attempting connection to:', newURL);
        
        // Disconnect existing socket
        if (socket) {
          console.log('[LocalService] 🔌 Disconnecting existing socket');
          socket.disconnect();
          socket = null;
        }
        
        // Create new socket with detected IP
        console.log('[LocalService] 🆕 Creating new socket...');
        socket = io(newURL, {
          transports: ['polling', 'websocket'],
          reconnectionDelay: 1000,
          reconnection: true,
          reconnectionAttempts: 3,
          timeout: 10000,
          autoConnect: true,
          forceNew: true
        });
        
        // Set up event listeners for new socket
        console.log('[LocalService] 🎧 Setting up socket listeners...');
        setupSocketListeners();
      } else {
        console.log('[LocalService] ❌ No server detected, trying original URL...');
        // Try original connection
        if (socket) {
          console.log('[LocalService] 🔄 Reconnecting existing socket...');
          socket.connect();
        } else {
          console.log('[LocalService] 🆕 Initializing new socket...');
          initSocket();
        }
      }
    } catch (error) {
      console.error('[LocalService] ❌ Reconnection error:', error);
      console.error('[LocalService] Error details:', {
        message: error.message,
        stack: error.stack,
        name: error.name
      });
    }
  };
  
  // Calculate exponential backoff delay
  const baseDelay = 2000; // 2 seconds base
  const maxDelay = 30000; // 30 seconds max
  const delay = Math.min(baseDelay * Math.pow(2, reconnectAttempts - 1), maxDelay);
  
  console.log(`[LocalService] Next reconnection attempt in ${delay}ms`);
  
  // Schedule next attempt with exponential backoff
  reconnectInterval = setTimeout(attemptReconnection, delay);
}

// Start connection monitoring
function startConnectionMonitoring() {
  if (connectionCheckInterval) {
    clearInterval(connectionCheckInterval);
  }
  
  connectionCheckInterval = setInterval(() => {
    if (!socket || !socket.connected) {
      console.log('[LocalService] Connection lost, starting reconnection...');
      startReconnection();
    } else {
      // Check if heartbeat is still active
      const timeSinceLastHeartbeat = Date.now() - lastHeartbeat;
      if (timeSinceLastHeartbeat > heartbeatTimeout) {
        console.log('[LocalService] Heartbeat timeout, connection may be stale');
        startReconnection();
      }
    }
  }, 5000); // Check every 5 seconds
}

// Start heartbeat to keep connection alive
function startHeartbeat() {
  if (heartbeatInterval) {
    clearInterval(heartbeatInterval);
  }
  
  heartbeatInterval = setInterval(() => {
    if (socket && socket.connected) {
      console.log('[LocalService] Sending heartbeat...');
      socket.emit('ping', { timestamp: Date.now() });
    }
  }, 30000); // Send heartbeat every 30 seconds
}

// Handle heartbeat response
function handleHeartbeat() {
  lastHeartbeat = Date.now();
  console.log('[LocalService] Heartbeat received');
}

// Try alternative connection methods
async function tryAlternativeConnection() {
  console.log('[LocalService] ===== TRYING ALTERNATIVE CONNECTION =====');
  
  // Method 1: Try localhost if not already tried
  if (!currentServerURL?.includes('localhost')) {
    console.log('[LocalService] 🔍 Trying localhost...');
    const localhostURL = `${window.location.protocol}//localhost:3001`;
    const isLocalhostWorking = await testServerIP('localhost');
    if (isLocalhostWorking) {
      console.log('[LocalService] ✅ Localhost is working, switching...');
      currentServerURL = localhostURL;
      await reconnectWithNewURL();
      return;
    }
  }
  
  // Method 2: Try current hostname with different ports
  const currentHost = window.location.hostname;
  if (currentHost !== 'localhost' && currentHost !== '127.0.0.1') {
    console.log('[LocalService] 🔍 Trying current hostname...');
    const hostnameURL = `${window.location.protocol}//${currentHost}:3001`;
    const isHostnameWorking = await testServerIP(currentHost);
    if (isHostnameWorking) {
      console.log('[LocalService] ✅ Current hostname is working, switching...');
      currentServerURL = hostnameURL;
      await reconnectWithNewURL();
      return;
    }
  }
  
  // Method 3: Try to detect server IP again
  console.log('[LocalService] 🔍 Re-detecting server IP...');
  const detectedIP = await detectServerIP();
  if (detectedIP && detectedIP !== currentServerURL?.split('://')[1]?.split(':')[0]) {
    console.log('[LocalService] ✅ New IP detected, switching...');
    currentServerURL = `${window.location.protocol}//${detectedIP}:3001`;
    await reconnectWithNewURL();
    return;
  }
  
  console.log('[LocalService] ❌ No alternative connection found');
  console.log('[LocalService] ======================================');
}

// Reconnect with new URL
async function reconnectWithNewURL() {
  console.log('[LocalService] 🔄 Reconnecting with new URL:', currentServerURL);
  
  // Disconnect existing socket
  if (socket) {
    socket.disconnect();
    socket = null;
  }
  
  // Try to connect with new URL
  try {
    await initSocket();
  } catch (error) {
    console.error('[LocalService] ❌ Failed to reconnect:', error);
  }
}

// Setup socket event listeners (extracted for reuse)
function setupSocketListeners() {
  if (!socket) return;
  
  socket.on('connect', () => {
    console.log('[LocalService] ✅ Connected to server');
    console.log('[LocalService] Socket ID:', socket?.id);
    reconnectAttempts = 0;
    isConnecting = false;
    
    if (reconnectInterval) {
      clearInterval(reconnectInterval);
      reconnectInterval = null;
    }
    
    startConnectionMonitoring();
    startHeartbeat();
  });

  socket.on('disconnect', (reason) => {
    console.log('[LocalService] ❌ Disconnected from server. Reason:', reason);
    isConnecting = false;
    
    if (reason === 'io server disconnect' || reason === 'io client disconnect') {
      startReconnection();
    }
  });

  socket.on('connect_error', (error) => {
    console.error('[LocalService] ❌ Connection error:', error.message);
    isConnecting = false;
    startReconnection();
  });

  socket.on('reconnect', (attemptNumber) => {
    console.log('[LocalService] 🔄 Reconnected after', attemptNumber, 'attempts');
    reconnectAttempts = 0;
    isConnecting = false;
  });

  socket.on('newDraw', (draw) => {
    console.log('[LocalService] ===== NEW DRAW FROM SERVER =====');
    console.log('[LocalService] Received newDraw from server:', draw);
    emit('newDraw', draw);
    console.log('[LocalService] =================================');
  });

  socket.on('reconnect_error', (error) => {
    console.error('[LocalService] ❌ Reconnection error:', error.message);
  });

  socket.on('reconnect_failed', () => {
    console.error('[LocalService] ❌ Reconnection failed completely');
    startReconnection();
  });

  socket.on('init', (data) => {
    console.log('[LocalService] Received init data:', data);
    if (data.config) {
      localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(data.config));
    }
    if (data.draws) {
      localStorage.setItem(STORAGE_KEYS.DRAWS, JSON.stringify(data.draws));
    }
    emit('init', data);
  });

  socket.on('configUpdated', (config) => {
    console.log('[LocalService] Received config update:', config);
    localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(config));
    emit('configUpdated', config);
  });

  socket.on('historyCleared', (data) => {
    console.log('[LocalService] Received history cleared:', data);
    if (data.sessionId) {
      const draws = getDraws();
      const filtered = draws.filter(d => d.session_id !== data.sessionId);
      localStorage.setItem(STORAGE_KEYS.DRAWS, JSON.stringify(filtered));
    } else {
      localStorage.setItem(STORAGE_KEYS.DRAWS, JSON.stringify([]));
    }
    emit('historyCleared', data);
  });

  // Handle heartbeat response
  socket.on('pong', (data) => {
    handleHeartbeat();
  });

  // Handle state synchronization
  socket.on('syncState', (data) => {
    console.log('[LocalService] Received state sync:', data);
    if (data.config) {
      localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(data.config));
      emit('configUpdated', data.config);
    }
    if (data.draws) {
      localStorage.setItem(STORAGE_KEYS.DRAWS, JSON.stringify(data.draws));
      emit('stateSynced', data.draws);
    }
  });

  // Request state sync when connecting
  socket.on('connect', () => {
    console.log('[LocalService] Requesting state sync...');
    socket.emit('requestSync');
  });
}

export interface LotteryConfig {
  id?: string;
  min_number: number;
  max_number: number;
  event_name: string;
  created_at?: string;
  updated_at?: string;
}

export interface LotteryDraw {
  id: string;
  number: number;
  drawn_at: string;
  session_id: string;
  created_at: string;
}

// Storage keys
const STORAGE_KEYS = {
  CONFIG: 'sortekids_config',
  DRAWS: 'sortekids_draws',
  SESSION: 'sortekids-session'
};

// Socket.IO instance
let socket: Socket | null = null;

// Event listeners
type EventCallback = (data: any) => void;
const eventListeners = new Map<string, EventCallback[]>();

// Connection management
let isConnecting = false;
let reconnectAttempts = 0;
let maxReconnectAttempts = 10;
let reconnectInterval: NodeJS.Timeout | null = null;
let connectionCheckInterval: NodeJS.Timeout | null = null;
let heartbeatInterval: NodeJS.Timeout | null = null;
let lastHeartbeat = 0;
let heartbeatTimeout = 10000; // 10 seconds timeout for heartbeat

// Initialize Socket.IO connection with SIMPLE detection
function initSocket() {
  if (socket && socket.connected) {
    console.log('[LocalService] Socket already connected, returning existing socket');
    return socket;
  }

  // Get server URL with SIMPLE detection (always uses current hostname)
  if (!currentServerURL) {
    console.log('[LocalService] 🔍 Detecting server URL...');
    currentServerURL = getServerURL();
    console.log('[LocalService] 🎯 Server URL determined:', currentServerURL);
  }

  console.log('[LocalService] ===== INITIALIZING SOCKET =====');
  console.log('[LocalService] Connecting to server:', currentServerURL);
  console.log('[LocalService] Current location:', window.location.href);
  console.log('[LocalService] Hostname:', window.location.hostname);
  console.log('[LocalService] Protocol:', window.location.protocol);
  console.log('[LocalService] Port:', window.location.port);
  console.log('[LocalService] ================================');
  
  try {
    socket = io(currentServerURL, {
      transports: ['polling', 'websocket'], // Polling first for better mobile compatibility
      reconnectionDelay: 2000,
      reconnection: true,
      reconnectionAttempts: 5,
      timeout: 15000,
      autoConnect: true,
      forceNew: true // Force new connection
    });

    socket.on('connect', () => {
      console.log('[LocalService] ✅ Connected to server');
      console.log('[LocalService] Socket ID:', socket?.id);
      console.log('[LocalService] Server URL:', currentServerURL);
      console.log('[LocalService] Current location:', window.location.href);
      
      // Reset reconnection attempts on successful connection
      reconnectAttempts = 0;
      isConnecting = false;
      
      // Clear any existing reconnect intervals
      if (reconnectInterval) {
        clearInterval(reconnectInterval);
        reconnectInterval = null;
      }
      
      // Start connection monitoring and heartbeat
      startConnectionMonitoring();
      startHeartbeat();
    });

    socket.on('disconnect', (reason) => {
      console.log('[LocalService] ❌ Disconnected from server. Reason:', reason);
      isConnecting = false;
      
      // Start aggressive reconnection for network changes
      if (reason === 'io server disconnect' || reason === 'io client disconnect') {
        console.log('[LocalService] Server disconnected, starting reconnection...');
        startReconnection();
      }
    });

    socket.on('connect_error', (error) => {
      console.error('[LocalService] ❌ Connection error:', error.message);
      console.error('[LocalService] Server URL:', currentServerURL);
      console.error('[LocalService] Current location:', window.location.href);
      console.error('[LocalService] Error details:', error);
      isConnecting = false;
      
      // Try alternative connection methods
      console.log('[LocalService] 🔄 Trying alternative connection methods...');
      tryAlternativeConnection();
    });

    socket.on('reconnect', (attemptNumber) => {
      console.log('[LocalService] 🔄 Reconnected after', attemptNumber, 'attempts');
      reconnectAttempts = 0;
      isConnecting = false;
    });

    // Listen for newDraw events from server
    socket.on('newDraw', (draw) => {
      console.log('[LocalService] ===== NEW DRAW FROM SERVER =====');
      console.log('[LocalService] Received newDraw from server:', draw);
      console.log('[LocalService] Emitting to local listeners...');
      emit('newDraw', draw);
      console.log('[LocalService] =================================');
    });

    socket.on('reconnect_error', (error) => {
      console.error('[LocalService] ❌ Reconnection error:', error.message);
    });

    socket.on('reconnect_failed', () => {
      console.error('[LocalService] ❌ Reconnection failed completely');
      startReconnection();
    });

    // Set up all event listeners
    setupSocketListeners();

    return socket;
  } catch (error) {
    console.error('[LocalService] ❌ Error initializing socket:', error);
    return null;
  }
}

// Helper to emit events to listeners
function emit(type: string, data: any) {
  console.log(`[LocalService] Emitting event '${type}' to ${eventListeners.get(type)?.length || 0} listeners`);
  const listeners = eventListeners.get(type);
  if (listeners) {
    listeners.forEach(callback => {
      try {
        callback(data);
      } catch (error) {
        console.error(`[LocalService] Error in listener for '${type}':`, error);
      }
    });
  } else {
    console.log(`[LocalService] No listeners for event '${type}'`);
  }
}

// Event subscription
export function on(event: string, callback: EventCallback) {
  if (!eventListeners.has(event)) {
    eventListeners.set(event, []);
  }
  eventListeners.get(event)!.push(callback);
  console.log(`[LocalService] Added listener for '${event}' (total: ${eventListeners.get(event)?.length})`);
}

export function off(event: string, callback: EventCallback) {
  const callbacks = eventListeners.get(event);
  if (callbacks) {
    const index = callbacks.indexOf(callback);
    if (index > -1) {
      callbacks.splice(index, 1);
    }
  }
}

// Get or create session ID - Use session code for device pairing
export function getSessionId(): string {
  // If we have a session code, use it
  if (currentSessionCode) {
    console.log('[LocalService] Using session code:', currentSessionCode);
    return `sortekids-session-${currentSessionCode}`;
  }
  
  // Fallback to shared session
  let sessionId = localStorage.getItem(STORAGE_KEYS.SESSION);
  const sharedSessionId = 'sortekids-shared-session-2024';
  
  if (!sessionId || sessionId !== sharedSessionId) {
    sessionId = sharedSessionId;
    localStorage.setItem(STORAGE_KEYS.SESSION, sessionId);
    console.log('[LocalService] Using fallback session ID:', sessionId);
  }
  
  return sessionId;
}

// Set session code
export function setSessionCode(code: string | null): void {
  console.log('[LocalService] Setting session code:', code);
  currentSessionCode = code;
  
  if (code) {
    localStorage.setItem('sortekids_session', code);
  } else {
    localStorage.removeItem('sortekids_session');
  }
}

// Get session code
export function getSessionCode(): string | null {
  return currentSessionCode;
}

// Config operations
export function getConfig(): LotteryConfig {
  const stored = localStorage.getItem(STORAGE_KEYS.CONFIG);
  if (stored) {
    return JSON.parse(stored);
  }
  // Default config
  const defaultConfig: LotteryConfig = {
    min_number: 1,
    max_number: 100,
    event_name: 'SorteKids Event',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(defaultConfig));
  return defaultConfig;
}

export function updateConfig(config: Partial<LotteryConfig>): void {
  const current = getConfig();
  const updated = {
    ...current,
    ...config,
    updated_at: new Date().toISOString()
  };
  localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(updated));
  
  // Send to server
  const sock = initSocket();
  if (sock && sock.connected) {
    sock.emit('updateConfig', updated);
  } else {
    emit('configUpdated', updated);
  }
}

// Draw operations
export function getDraws(sessionId?: string): LotteryDraw[] {
  const stored = localStorage.getItem(STORAGE_KEYS.DRAWS);
  if (!stored) return [];
  
  const allDraws: LotteryDraw[] = JSON.parse(stored);
  
  // Sempre filtra por sessionId se fornecido, senão retorna todos
  const filteredDraws = sessionId 
    ? allDraws.filter(draw => draw.session_id === sessionId)
    : allDraws;
  
  // Sempre ordena por data (mais recente primeiro)
  return filteredDraws.sort((a, b) => new Date(b.drawn_at).getTime() - new Date(a.drawn_at).getTime());
}

export function addDraw(number: number, sessionId: string): LotteryDraw {
  const draw: LotteryDraw = {
    id: crypto.randomUUID(),
    number,
    drawn_at: new Date().toISOString(),
    session_id: sessionId,
    created_at: new Date().toISOString()
  };
  
  const draws = getDraws();
  draws.push(draw);
  
  // Keep only last 100 draws to avoid storage issues
  const limitedDraws = draws.slice(-100);
  localStorage.setItem(STORAGE_KEYS.DRAWS, JSON.stringify(limitedDraws));
  
  // Send to server
  const sock = initSocket();
  if (sock && sock.connected) {
    // Server will handle the draw and broadcast
  } else {
    emit('newDraw', draw);
  }
  
  return draw;
}

export function clearDraws(sessionId: string): void {
  const draws = getDraws();
  const filtered = draws.filter(draw => draw.session_id !== sessionId);
  localStorage.setItem(STORAGE_KEYS.DRAWS, JSON.stringify(filtered));
  
  // Send to server
  const sock = initSocket();
  if (sock && sock.connected) {
    sock.emit('clearHistory', { sessionId });
  } else {
    emit('historyCleared', { sessionId });
  }
}

export function drawNumber(minNumber: number, maxNumber: number, sessionId: string): LotteryDraw {
  console.log('[LocalService] drawNumber called with:', { minNumber, maxNumber, sessionId });
  
  try {
    // Validate input
    if (minNumber >= maxNumber) {
      throw new Error('Número mínimo deve ser menor que o máximo');
    }
    
    if (minNumber < 1 || maxNumber < 1) {
      throw new Error('Números devem ser positivos');
    }
    
    // Send to server
    const sock = initSocket();
    console.log('[LocalService] Socket status:', sock ? 'exists' : 'null', sock?.connected ? 'connected' : 'disconnected');
    
    if (sock && sock.connected) {
      console.log('[LocalService] Sending draw request to server...');
      sock.emit('draw', { sessionId, minNumber, maxNumber });
      // Server will broadcast the result
      return {
        id: 'pending',
        number: 0,
        drawn_at: new Date().toISOString(),
        session_id: sessionId,
        created_at: new Date().toISOString()
      };
    } else {
      console.log('[LocalService] Server not connected, using local fallback...');
      // Fallback to local
      const randomNumber = Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber;
      console.log('[LocalService] Generated random number:', randomNumber);
      return addDraw(randomNumber, sessionId);
    }
  } catch (error) {
    console.error('[LocalService] Error in drawNumber:', error);
    throw error;
  }
}

export function sendSpecificNumber(number: number, sessionId: string): LotteryDraw {
  console.log('[LocalService] ===== SEND SPECIFIC NUMBER =====');
  console.log('[LocalService] sendSpecificNumber called with:', { number, sessionId });
  console.log('[LocalService] Current server URL:', currentServerURL);
  console.log('[LocalService] Current location:', window.location.href);
  console.log('[LocalService] Session code:', currentSessionCode);
  console.log('[LocalService] Generated session ID:', sessionId);
  console.log('[LocalService] ================================');
  
  try {
    // Send to server
    const sock = initSocket();
    console.log('[LocalService] Socket status:', sock ? 'exists' : 'null', sock?.connected ? 'connected' : 'disconnected');
    console.log('[LocalService] Socket ID:', sock?.id);
    console.log('[LocalService] Socket transport:', sock?.io?.engine?.transport?.name);
    
    if (sock && sock.connected) {
      console.log('[LocalService] ✅ Socket connected, sending specific number...');
      console.log('[LocalService] Emitting drawSpecific with:', { sessionId, number });
      
      // Emit the event
      sock.emit('drawSpecific', { sessionId, number });
      console.log('[LocalService] ✅ Event emitted successfully');
      
      // Verify the event was sent
      setTimeout(() => {
        console.log('[LocalService] Event emission verification completed');
        console.log('[LocalService] Socket still connected:', sock.connected);
      }, 100);
      
      // Server will broadcast the result
      return {
        id: 'pending',
        number: number,
        drawn_at: new Date().toISOString(),
        session_id: sessionId,
        created_at: new Date().toISOString()
      };
    } else {
      console.log('[LocalService] ❌ Server not connected, using local fallback...');
      console.log('[LocalService] Socket exists:', !!sock);
      console.log('[LocalService] Socket connected:', sock?.connected);
      
      // Fallback to local
      const localDraw = addDraw(number, sessionId);
      console.log('[LocalService] Local draw created:', localDraw);
      return localDraw;
    }
  } catch (error) {
    console.error('[LocalService] ❌ Error in sendSpecificNumber:', error);
    console.error('[LocalService] Error details:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    throw error;
  }
}

// Check if system is available (always true for local)
export function isAvailable(): boolean {
  return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
}

// Get connection status
export function getConnectionType(): 'local' | 'none' {
  return isAvailable() ? 'local' : 'none';
}

// Get connection status
export function isConnected(): boolean {
  return socket ? socket.connected : false;
}

// Force reconnection
export function forceReconnect(): void {
  console.log('[LocalService] Force reconnection requested');
  
  // Disconnect existing socket
  if (socket) {
    socket.disconnect();
    socket = null;
  }
  
  // Clear existing intervals
  if (reconnectInterval) {
    clearInterval(reconnectInterval);
    reconnectInterval = null;
  }
  if (connectionCheckInterval) {
    clearInterval(connectionCheckInterval);
    connectionCheckInterval = null;
  }
  
  // Reset state
  isConnecting = false;
  reconnectAttempts = 0;
  
  // Start fresh connection
  connect();
}

// Test server connectivity
export async function testServerConnection(): Promise<boolean> {
  try {
    const serverURL = currentServerURL || await getServerURL();
    const httpURL = serverURL.replace('ws://', 'http://').replace('wss://', 'https://');
    const response = await fetch(`${httpURL}/health`, {
      method: 'GET',
      mode: 'cors',
      timeout: 5000
    });
    return response.ok;
  } catch (error) {
    console.log('[LocalService] Server connection test failed:', error);
    return false;
  }
}

// Initialize connection (SIMPLE version)
export function connect() {
  console.log('[LocalService] Starting connection...');
  
  // Disconnect existing socket if any
  if (socket) {
    socket.disconnect();
    socket = null;
  }
  
  // Clear any existing intervals
  if (reconnectInterval) {
    clearInterval(reconnectInterval);
    reconnectInterval = null;
  }
  if (connectionCheckInterval) {
    clearInterval(connectionCheckInterval);
    connectionCheckInterval = null;
  }
  
  // Reset connection state
  isConnecting = false;
  reconnectAttempts = 0;
  
  // Try to connect with the detected URL
  try {
    initSocket();
    console.log('[LocalService] Socket initialization completed');
  } catch (error) {
    console.error('[LocalService] Failed to initialize socket:', error);
    // Start reconnection attempts if initial connection fails
    startReconnection();
  }
}

// Cleanup
export function cleanup() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
  
  // Clear all intervals
  if (reconnectInterval) {
    clearInterval(reconnectInterval);
    reconnectInterval = null;
  }
  if (connectionCheckInterval) {
    clearInterval(connectionCheckInterval);
    connectionCheckInterval = null;
  }
  if (heartbeatInterval) {
    clearInterval(heartbeatInterval);
    heartbeatInterval = null;
  }
  
  // Reset connection state
  isConnecting = false;
  reconnectAttempts = 0;
  
  eventListeners.clear();
}

