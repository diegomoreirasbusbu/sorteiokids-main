// Supabase service for real-time sync between devices
import { supabase, isConfigured } from './supabase';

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

// Event listeners
type EventCallback = (data: any) => void;
const eventListeners = new Map<string, EventCallback[]>();

// Realtime subscription
let drawsSubscription: any = null;
let configSubscription: any = null;

// Session management
let currentSessionCode: string | null = null;

// Initialize Supabase realtime
export function connect() {
  console.log('[SupabaseService] Starting connection...');
  console.log('[SupabaseService] Supabase configured:', isConfigured);
  
  if (!isConfigured) {
    console.warn('[SupabaseService] Supabase not configured, using localStorage fallback');
    return;
  }

  // Subscribe to lottery_draws changes
  drawsSubscription = supabase
    .channel('lottery_draws_channel')
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'lottery_draws'
      },
      (payload) => {
        console.log('[SupabaseService] New draw received:', payload);
        emit('newDraw', payload.new as LotteryDraw);
      }
    )
    .on(
      'postgres_changes',
      {
        event: 'DELETE',
        schema: 'public',
        table: 'lottery_draws'
      },
      (payload) => {
        console.log('[SupabaseService] Draw deleted:', payload);
        emit('historyCleared', { sessionId: payload.old.session_id });
      }
    )
    .subscribe((status) => {
      console.log('[SupabaseService] Subscription status:', status);
    });

  // Subscribe to lottery_config changes
  configSubscription = supabase
    .channel('lottery_config_channel')
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'lottery_config'
      },
      (payload) => {
        console.log('[SupabaseService] Config updated:', payload);
        emit('configUpdated', payload.new as LotteryConfig);
      }
    )
    .subscribe((status) => {
      console.log('[SupabaseService] Config subscription status:', status);
    });
}

// Disconnect subscriptions
export function cleanup() {
  if (drawsSubscription) {
    supabase.removeChannel(drawsSubscription);
    drawsSubscription = null;
  }
  if (configSubscription) {
    supabase.removeChannel(configSubscription);
    configSubscription = null;
  }
  eventListeners.clear();
}

// Emit events to listeners
function emit(type: string, data: any) {
  const listeners = eventListeners.get(type);
  if (listeners) {
    listeners.forEach(callback => {
      try {
        callback(data);
      } catch (error) {
        console.error(`[SupabaseService] Error in listener for '${type}':`, error);
      }
    });
  }
}

// Event subscription
export function on(event: string, callback: EventCallback) {
  if (!eventListeners.has(event)) {
    eventListeners.set(event, []);
  }
  eventListeners.get(event)!.push(callback);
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

// Get session ID
export function getSessionId(): string {
  if (currentSessionCode) {
    return `sortekids-session-${currentSessionCode}`;
  }
  
  // Use a default shared session
  return 'sortekids-shared-session-2024';
}

// Set session code
export function setSessionCode(code: string | null): void {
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

// Get config
export async function getConfig(): Promise<LotteryConfig | null> {
  if (!isConfigured) {
    // Fallback to localStorage
    const stored = localStorage.getItem('sortekids_config');
    if (stored) {
      return JSON.parse(stored);
    }
    return {
      min_number: 1,
      max_number: 100,
      event_name: 'SorteKids Event'
    };
  }

  try {
    const { data, error } = await supabase
      .from('lottery_config')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (error) throw error;
    
    // Save to localStorage as cache
    localStorage.setItem('sortekids_config', JSON.stringify(data));
    
    return data;
  } catch (error) {
    console.error('[SupabaseService] Error getting config:', error);
    // Fallback to localStorage
    const stored = localStorage.getItem('sortekids_config');
    if (stored) {
      return JSON.parse(stored);
    }
    return null;
  }
}

// Update config
export async function updateConfig(config: Partial<LotteryConfig>): Promise<void> {
  if (!isConfigured) {
    // Fallback to localStorage
    const current = await getConfig();
    const updated = { ...current, ...config, updated_at: new Date().toISOString() };
    localStorage.setItem('sortekids_config', JSON.stringify(updated));
    emit('configUpdated', updated);
    return;
  }

  try {
    const { data, error } = await supabase
      .from('lottery_config')
      .update({
        ...config,
        updated_at: new Date().toISOString()
      })
      .eq('id', config.id || '')
      .select()
      .single();

    if (error) throw error;
    
    // Update localStorage cache
    localStorage.setItem('sortekids_config', JSON.stringify(data));
  } catch (error) {
    console.error('[SupabaseService] Error updating config:', error);
    throw error;
  }
}

// Get draws for a session
export async function getDraws(sessionId?: string): Promise<LotteryDraw[]> {
  if (!isConfigured) {
    // Fallback to localStorage
    const stored = localStorage.getItem('sortekids_draws');
    if (!stored) return [];
    
    const allDraws: LotteryDraw[] = JSON.parse(stored);
    const filteredDraws = sessionId 
      ? allDraws.filter(draw => draw.session_id === sessionId)
      : allDraws;
    
    return filteredDraws.sort((a, b) => new Date(b.drawn_at).getTime() - new Date(a.drawn_at).getTime());
  }

  try {
    let query = supabase
      .from('lottery_draws')
      .select('*')
      .order('drawn_at', { ascending: false });

    if (sessionId) {
      query = query.eq('session_id', sessionId);
    }

    const { data, error } = await query.limit(100);

    if (error) throw error;
    
    // Save to localStorage as cache
    localStorage.setItem('sortekids_draws', JSON.stringify(data || []));
    
    return data || [];
  } catch (error) {
    console.error('[SupabaseService] Error getting draws:', error);
    // Fallback to localStorage
    const stored = localStorage.getItem('sortekids_draws');
    return stored ? JSON.parse(stored) : [];
  }
}

// Add a draw
export async function addDraw(number: number, sessionId: string): Promise<LotteryDraw> {
  const draw: LotteryDraw = {
    id: crypto.randomUUID(),
    number,
    drawn_at: new Date().toISOString(),
    session_id: sessionId,
    created_at: new Date().toISOString()
  };

  if (!isConfigured) {
    // Fallback to localStorage
    const stored = localStorage.getItem('sortekids_draws');
    const draws = stored ? JSON.parse(stored) : [];
    draws.push(draw);
    localStorage.setItem('sortekids_draws', JSON.stringify(draws.slice(-100)));
    
    // Emit locally for cross-tab communication
    emit('newDraw', draw);
    
    return draw;
  }

  try {
    const { data, error } = await supabase
      .from('lottery_draws')
      .insert(draw)
      .select()
      .single();

    if (error) throw error;
    
    // Realtime will broadcast this automatically
    return data;
  } catch (error) {
    console.error('[SupabaseService] Error adding draw:', error);
    
    // Fallback to localStorage
    const stored = localStorage.getItem('sortekids_draws');
    const draws = stored ? JSON.parse(stored) : [];
    draws.push(draw);
    localStorage.setItem('sortekids_draws', JSON.stringify(draws.slice(-100)));
    
    emit('newDraw', draw);
    
    return draw;
  }
}

// Send specific number
export async function sendSpecificNumber(number: number, sessionId: string): Promise<LotteryDraw> {
  console.log('[SupabaseService] Sending specific number:', { number, sessionId });
  return await addDraw(number, sessionId);
}

// Clear draws for a session
export async function clearDraws(sessionId: string): Promise<void> {
  if (!isConfigured) {
    // Fallback to localStorage
    const stored = localStorage.getItem('sortekids_draws');
    if (!stored) return;
    
    const allDraws: LotteryDraw[] = JSON.parse(stored);
    const filtered = allDraws.filter(draw => draw.session_id !== sessionId);
    localStorage.setItem('sortekids_draws', JSON.stringify(filtered));
    
    emit('historyCleared', { sessionId });
    return;
  }

  try {
    const { error } = await supabase
      .from('lottery_draws')
      .delete()
      .eq('session_id', sessionId);

    if (error) throw error;
    
    // Realtime will broadcast delete automatically
  } catch (error) {
    console.error('[SupabaseService] Error clearing draws:', error);
    throw error;
  }
}

// Check if Supabase is available
export function isAvailable(): boolean {
  return isConfigured;
}

// Check connection status
export function isConnected(): boolean {
  return isConfigured;
}

