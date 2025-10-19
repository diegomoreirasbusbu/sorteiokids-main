import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { networkInterfaces } from 'os';

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    server: 'SorteKids Server',
    version: '1.0.0'
  });
});

// In-memory storage
const storage = {
  config: {
    min_number: 1,
    max_number: 100,
    event_name: 'SorteKids Event',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  draws: [],
  sessions: new Map()
};

// Get local IP address
function getLocalIP() {
  const nets = networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      // Skip internal and non-IPv4 addresses
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return 'localhost';
}

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log(`✅ Cliente conectado: ${socket.id}`);

  // Send current state to newly connected client
  socket.emit('init', {
    config: storage.config,
    draws: storage.draws.slice(-100)
  });

  // Handle draw number
  socket.on('draw', (data) => {
    const { sessionId, minNumber, maxNumber } = data;
    
    console.log(`📥 Recebido pedido de sorteio: min=${minNumber}, max=${maxNumber}, session=${sessionId}`);
    
    const randomNumber = Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber;
    
    const draw = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      number: randomNumber,
      session_id: sessionId,
      drawn_at: new Date().toISOString(),
      created_at: new Date().toISOString()
    };

    storage.draws.push(draw);
    
    // Keep only last 100 draws
    if (storage.draws.length > 100) {
      storage.draws = storage.draws.slice(-100);
    }

    console.log(`🎲 Sorteio: ${randomNumber} (sessão: ${sessionId})`);
    
    // Broadcast to all clients
    io.emit('newDraw', draw);
  });

  // Handle config update
  socket.on('updateConfig', (config) => {
    storage.config = {
      ...storage.config,
      ...config,
      updated_at: new Date().toISOString()
    };
    
    console.log('⚙️  Config atualizada:', storage.config);
    
    // Broadcast to all clients
    io.emit('configUpdated', storage.config);
  });

  // Handle clear history
  socket.on('clearHistory', (data) => {
    const { sessionId } = data;
    
    if (sessionId) {
      storage.draws = storage.draws.filter(draw => draw.session_id !== sessionId);
      console.log(`🗑️  Histórico limpo para sessão: ${sessionId}`);
    } else {
      storage.draws = [];
      console.log('🗑️  Todo histórico limpo');
    }
    
    // Broadcast to all clients
    io.emit('historyCleared', { sessionId });
  });

  // Handle get config
  socket.on('getConfig', (callback) => {
    if (typeof callback === 'function') {
      callback(storage.config);
    }
  });

  // Handle get draws
  socket.on('getDraws', (data, callback) => {
    const { sessionId } = data;
    let draws = storage.draws;
    
    if (sessionId) {
      draws = draws.filter(draw => draw.session_id === sessionId);
    }
    
    if (typeof callback === 'function') {
      callback(draws.slice(-10).reverse());
    }
  });

  // Handle heartbeat ping
  socket.on('ping', (data) => {
    console.log(`💓 Heartbeat recebido de ${socket.id}`);
    socket.emit('pong', { 
      timestamp: Date.now(),
      serverTime: new Date().toISOString()
    });
  });

  // Handle state sync request
  socket.on('requestSync', () => {
    console.log(`🔄 Sincronização solicitada por ${socket.id}`);
    socket.emit('syncState', {
      config: storage.config,
      draws: storage.draws.slice(-100)
    });
  });

  // Handle specific number draw
  socket.on('drawSpecific', (data) => {
    const { sessionId, number } = data;
    
    console.log('🎯 ===== DRAW SPECIFIC RECEIVED =====');
    console.log(`📥 Recebido número específico: ${number} (sessão: ${sessionId})`);
    console.log(`👤 Cliente: ${socket.id}`);
    console.log(`🌐 Total de clientes conectados: ${io.engine.clientsCount}`);
    console.log(`🔐 Session ID format: ${sessionId}`);
    console.log(`🔍 Session validation: ${sessionId.includes('sortekids-session-') ? 'VALID' : 'INVALID'}`);
    console.log('=====================================');
    
    const draw = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      number: number,
      session_id: sessionId,
      drawn_at: new Date().toISOString(),
      created_at: new Date().toISOString()
    };

    storage.draws.push(draw);
    
    // Keep only last 100 draws
    if (storage.draws.length > 100) {
      storage.draws = storage.draws.slice(-100);
    }

    console.log(`🎲 Número específico salvo: ${number} (sessão: ${sessionId})`);
    console.log(`📊 Total de sorteios: ${storage.draws.length}`);
    
    // Broadcast to all clients
    console.log('📡 Broadcasting to all clients...');
    io.emit('newDraw', draw);
    console.log('✅ Broadcast completed');
    console.log('=====================================');
  });

  socket.on('disconnect', () => {
    console.log(`❌ Cliente desconectado: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 3001;
const localIP = getLocalIP();

server.listen(PORT, '0.0.0.0', () => {
  console.log('\n🚀 ====================================');
  console.log('🎲 Servidor SorteKids iniciado!');
  console.log('====================================');
  console.log(`📍 Local:    http://localhost:${PORT}`);
  console.log(`📱 Rede:     http://${localIP}:${PORT}`);
  console.log('====================================');
  console.log('💡 Para acessar do celular:');
  console.log(`   http://${localIP}:5173`);
  console.log('====================================\n');
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Desligando servidor...');
  process.exit(0);
});

