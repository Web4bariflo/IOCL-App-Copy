import mqtt, { MqttClient } from 'mqtt';

// MQTT Broker Configuration
const MQTT_BROKER_HOST = 'mqttbroker.bc-pl.com';

// IMPORTANT:
// Port 1883 is your MQTT TCP port.
// Expo React Native requires a WebSocket port and path.
const MQTT_WEBSOCKET_URL =
  'wss://mqttbroker.bc-pl.com:443/mqtt';

const MQTT_USERNAME = 'mqttuser';
const MQTT_PASSWORD = 'Bfl@2025';

// Heartbeat Topic
const HEARTBEAT_TOPIC =
  'aquapod/test/Controller001/heartbeat';

// If no heartbeat arrives within 15 seconds,
// controller will be marked as OFFLINE.
const HEARTBEAT_TIMEOUT = 15000;

export type HeartbeatStatus = 'ONLINE' | 'OFFLINE';

let mqttClient: MqttClient | null = null;

let heartbeatTimer:
  | ReturnType<typeof setTimeout>
  | null = null;

let connectionCleanup: (() => void) | null = null;

// Clear heartbeat timeout
const clearHeartbeatTimer = () => {
  if (heartbeatTimer) {
    clearTimeout(heartbeatTimer);
    heartbeatTimer = null;
  }
};

// Connect MQTT and subscribe to heartbeat
export const connectHeartbeatMqtt = (
  onStatusChange: (status: HeartbeatStatus) => void
): (() => void) => {

  // Close previous connection if available
  if (mqttClient) {
    mqttClient.end(true);
    mqttClient = null;
  }

  if (connectionCleanup) {
    connectionCleanup();
    connectionCleanup = null;
  }

  clearHeartbeatTimer();

  // Generate unique client ID
  const clientId =
    `wastewater_app_${Math.random()
      .toString(16)
      .slice(2, 10)}`;

  console.log('================================');
  console.log('Connecting to MQTT Broker...');
  console.log('Broker:', MQTT_BROKER_HOST);
  console.log('Topic:', HEARTBEAT_TOPIC);
  console.log('================================');

  onStatusChange('OFFLINE');

  // Establish MQTT WebSocket connection
  const client = mqtt.connect(MQTT_WEBSOCKET_URL, {
    clientId,
    username: MQTT_USERNAME,
    password: MQTT_PASSWORD,
    clean: true,
    connectTimeout: 10000,
    reconnectPeriod: 5000,
    keepalive: 30,
  });

  mqttClient = client;

  let isActive = true;

  const setStatus = (status: HeartbeatStatus) => {
    if (isActive) {
      onStatusChange(status);
    }
  };

  // MQTT Connected
// MQTT Connected
client.on('connect', () => {
  console.log('✅ MQTT CONNECTED');
  console.log('Broker URL:', MQTT_WEBSOCKET_URL);
  console.log('Client ID:', clientId);

  setStatus('OFFLINE');

  client.subscribe(
    HEARTBEAT_TOPIC,
    { qos: 0 },
    (error) => {
      if (error) {
        console.log('❌ SUBSCRIPTION ERROR:', error.message);
        return;
      }

      console.log('✅ SUBSCRIBED TO:', HEARTBEAT_TOPIC);
    }
  );
});

// Receive MQTT messages
client.on('message', (topic, message) => {
  console.log('📩 MQTT MESSAGE RECEIVED');
  console.log('Received Topic:', topic);
  console.log('Received Message:', message.toString());

  if (topic !== HEARTBEAT_TOPIC) {
    console.log('❌ Topic mismatch');
    return;
  }

  try {
    const payload = JSON.parse(message.toString());

    console.log('Parsed Heartbeat:', payload.Heartbeat);

    const heartbeat = String(
      payload?.Heartbeat ?? ''
    ).trim().toUpperCase();

    if (heartbeat === 'ALIVE') {
      console.log('🟢 CONTROLLER ONLINE');

      setStatus('ONLINE');

      clearHeartbeatTimer();

      heartbeatTimer = setTimeout(() => {
        console.log('🔴 HEARTBEAT TIMEOUT - OFFLINE');
        setStatus('OFFLINE');
      }, HEARTBEAT_TIMEOUT);

    } else {
      console.log('🔴 INVALID HEARTBEAT:', heartbeat);

      clearHeartbeatTimer();
      setStatus('OFFLINE');
    }

  } catch (error) {
    console.log('❌ JSON PARSING ERROR:', error);

    clearHeartbeatTimer();
    setStatus('OFFLINE');
  }
});

// Connection error
client.on('error', (error) => {
  console.log('❌ MQTT ERROR:', error.message);
  clearHeartbeatTimer();
  setStatus('OFFLINE');
});

// Reconnection
client.on('reconnect', () => {
  console.log('🔄 MQTT RECONNECTING...');
  clearHeartbeatTimer();
  setStatus('OFFLINE');
});

// Offline
client.on('offline', () => {
  console.log('🔴 MQTT OFFLINE');
  clearHeartbeatTimer();
  setStatus('OFFLINE');
});

// Connection closed
client.on('close', () => {
  console.log('🔴 MQTT CONNECTION CLOSED');
  clearHeartbeatTimer();
  setStatus('OFFLINE');
});

  // MQTT Connection Error
  client.on('error', (error) => {
    console.log(
      'MQTT Connection Error:',
      error.message
    );

    clearHeartbeatTimer();
    setStatus('OFFLINE');
  });

  // Cleanup function
  const disconnect = () => {
    if (!isActive) {
      return;
    }

    isActive = false;

    clearHeartbeatTimer();

    if (mqttClient === client) {
      mqttClient = null;
    }

    client.end(true);

    console.log('MQTT Disconnected');
  };

  connectionCleanup = disconnect;

  return disconnect;
};
