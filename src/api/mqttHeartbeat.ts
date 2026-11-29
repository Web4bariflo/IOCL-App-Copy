// import 'react-native-get-random-values';
// import mqtt, { MqttClient } from 'mqtt';

// // MQTT Broker Configuration
// const MQTT_BROKER_HOST = 'mqttbroker.bc-pl.com';

// // IMPORTANT:
// // Port 1883 is your MQTT TCP port.
// // Expo React Native requires a WebSocket port and path.
// const MQTT_WEBSOCKET_URL =
//   'wss://mqttbroker.bc-pl.com:443/mqtt';

// const MQTT_USERNAME = 'mqttuser';
// const MQTT_PASSWORD = 'Bfl@2025';

// // Heartbeat Topic
// const HEARTBEAT_TOPIC =
//   'aquapod/test/Controller001/heartbeat';

// // If no heartbeat arrives within 15 seconds,
// // controller will be marked as OFFLINE.
// const HEARTBEAT_TIMEOUT = 15000;

// export type HeartbeatStatus = 'ONLINE' | 'OFFLINE';

// let mqttClient: MqttClient | null = null;

// let heartbeatTimer:
//   | ReturnType<typeof setTimeout>
//   | null = null;

// let connectionCleanup: (() => void) | null = null;

// // Clear heartbeat timeout
// const clearHeartbeatTimer = () => {
//   if (heartbeatTimer) {
//     clearTimeout(heartbeatTimer);
//     heartbeatTimer = null;
//   }
// };

// // Connect MQTT and subscribe to heartbeat
// export const connectHeartbeatMqtt = (
//   onStatusChange: (status: HeartbeatStatus) => void
// ): (() => void) => {

//   // Close previous connection if available
//   if (mqttClient) {
//     mqttClient.end(true);
//     mqttClient = null;
//   }

//   if (connectionCleanup) {
//     connectionCleanup();
//     connectionCleanup = null;
//   }

//   clearHeartbeatTimer();

//   // Generate unique client ID
//   const clientId =
//     `wastewater_app_${Math.random()
//       .toString(16)
//       .slice(2, 10)}`;

//   console.log('================================');
//   console.log('Connecting to MQTT Broker...');
//   console.log('Broker:', MQTT_BROKER_HOST);
//   console.log('Topic:', HEARTBEAT_TOPIC);
//   console.log('================================');

//   onStatusChange('OFFLINE');

//   // Establish MQTT WebSocket connection
//   const client = mqtt.connect(MQTT_WEBSOCKET_URL, {
//     clientId,
//     username: MQTT_USERNAME,
//     password: MQTT_PASSWORD,
//     clean: true,
//     connectTimeout: 10000,
//     reconnectPeriod: 5000,
//     keepalive: 30,
//   });

//   mqttClient = client;

//   let isActive = true;

//   const setStatus = (status: HeartbeatStatus) => {
//     if (isActive) {
//       onStatusChange(status);
//     }
//   };

//   // MQTT Connected
// // MQTT Connected
// client.on('connect', () => {
//   console.log('✅ MQTT CONNECTED');
//   console.log('Broker URL:', MQTT_WEBSOCKET_URL);
//   console.log('Client ID:', clientId);

//   setStatus('OFFLINE');

//   client.subscribe(
//     HEARTBEAT_TOPIC,
//     { qos: 0 },
//     (error) => {
//       if (error) {
//         console.log('❌ SUBSCRIPTION ERROR:', error.message);
//         return;
//       }

//       console.log('✅ SUBSCRIBED TO:', HEARTBEAT_TOPIC);
//     }
//   );
// });

// // Receive MQTT messages
// client.on('message', (topic, message) => {
//   console.log('📩 MQTT MESSAGE RECEIVED');
//   console.log('Received Topic:', topic);
//   console.log('Received Message:', message.toString());

//   if (topic !== HEARTBEAT_TOPIC) {
//     console.log('❌ Topic mismatch');
//     return;
//   }

//   try {
//     const payload = JSON.parse(message.toString());

//     console.log('Parsed Heartbeat:', payload.Heartbeat);

//     const heartbeat = String(
//       payload?.Heartbeat ?? ''
//     ).trim().toUpperCase();

//     if (heartbeat === 'ALIVE') {
//       console.log('🟢 CONTROLLER ONLINE');

//       setStatus('ONLINE');

//       clearHeartbeatTimer();

//       heartbeatTimer = setTimeout(() => {
//         console.log('🔴 HEARTBEAT TIMEOUT - OFFLINE');
//         setStatus('OFFLINE');
//       }, HEARTBEAT_TIMEOUT);

//     } else {
//       console.log('🔴 INVALID HEARTBEAT:', heartbeat);

//       clearHeartbeatTimer();
//       setStatus('OFFLINE');
//     }

//   } catch (error) {
//     console.log('❌ JSON PARSING ERROR:', error);

//     clearHeartbeatTimer();
//     setStatus('OFFLINE');
//   }
// });

// // Connection error
// client.on('error', (error) => {
//   console.log('❌ MQTT ERROR:', error.message);
//   clearHeartbeatTimer();
//   setStatus('OFFLINE');
// });

// // Reconnection
// client.on('reconnect', () => {
//   console.log('🔄 MQTT RECONNECTING...');
//   clearHeartbeatTimer();
//   setStatus('OFFLINE');
// });

// // Offline
// client.on('offline', () => {
//   console.log('🔴 MQTT OFFLINE');
//   clearHeartbeatTimer();
//   setStatus('OFFLINE');
// });

// // Connection closed
// client.on('close', () => {
//   console.log('🔴 MQTT CONNECTION CLOSED');
//   clearHeartbeatTimer();
//   setStatus('OFFLINE');
// });

//   // MQTT Connection Error
//   client.on('error', (error) => {
//     console.log(
//       'MQTT Connection Error:',
//       error.message
//     );

//     clearHeartbeatTimer();
//     setStatus('OFFLINE');
//   });

//   // Cleanup function
//   const disconnect = () => {
//     if (!isActive) {
//       return;
//     }

//     isActive = false;

//     clearHeartbeatTimer();

//     if (mqttClient === client) {
//       mqttClient = null;
//     }

//     client.end(true);

//     console.log('MQTT Disconnected');
//   };

//   connectionCleanup = disconnect;

//   return disconnect;
// };



import 'react-native-get-random-values';
import mqtt, { MqttClient } from 'mqtt';

// MQTT Broker Configuration
const MQTT_WEBSOCKET_URL =
  'wss://mqttbroker.bc-pl.com:443/mqtt';

const MQTT_USERNAME = 'mqttuser';
const MQTT_PASSWORD = 'Bfl@2025';

const HEARTBEAT_TIMEOUT = 15000;

export type HeartbeatStatus = 'ONLINE' | 'OFFLINE';

type StatusCallback = (status: HeartbeatStatus) => void;

// One shared MQTT connection
let mqttClient: MqttClient | null = null;

// Separate listeners and timers for each controller topic
const statusListeners = new Map<string, Set<StatusCallback>>();

const heartbeatTimers = new Map<
  string,
  ReturnType<typeof setTimeout>
>();

const subscribedTopics = new Set<string>();

const getHeartbeatTopic = (controllerId: string) => {
  const topic = `aquapod/test/${controllerId}/heartbeat`;

  console.log('MQTT SUBSCRIBE TOPIC:', topic);

  return topic;
};

const clearHeartbeatTimer = (topic: string) => {
  const timer = heartbeatTimers.get(topic);

  if (timer) {
    clearTimeout(timer);
    heartbeatTimers.delete(topic);
  }
};

const updateStatus = (
  topic: string,
  status: HeartbeatStatus
) => {
  const listeners = statusListeners.get(topic);

  listeners?.forEach((callback) => {
    callback(status);
  });
};

const markAllOffline = () => {
  statusListeners.forEach((_, topic) => {
    clearHeartbeatTimer(topic);
    updateStatus(topic, 'OFFLINE');
  });
};

// Subscribe to all registered controller topics
const subscribeToRegisteredTopics = () => {
  if (!mqttClient?.connected) {
    return;
  }

  statusListeners.forEach((_, topic) => {
    if (subscribedTopics.has(topic)) {
      return;
    }

    mqttClient?.subscribe(topic, { qos: 0 }, (error) => {
      if (error) {
        console.log('Subscription error:', topic, error.message);
        return;
      }

      subscribedTopics.add(topic);
      console.log('Subscribed to:', topic);
    });
  });
};

// Create one MQTT connection
const createMqttConnection = () => {
  if (mqttClient) {
    return;
  }

  const clientId =
    `iocl_app_${Math.random().toString(16).slice(2, 10)}`;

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

  client.on('connect', () => {
    console.log('MQTT CONNECTED');
    subscribedTopics.clear();
    subscribeToRegisteredTopics();
  });

  client.on('message', (topic, message) => {
     console.log('RECEIVED MQTT TOPIC:', topic);
  console.log('RECEIVED MQTT MESSAGE:', message.toString());
    // Ignore messages from topics we are not monitoring
    if (!statusListeners.has(topic)) {
      return;
    }

    try {
      const payload = JSON.parse(message.toString());
      console.log('PARSED MQTT PAYLOAD:', payload);

      const heartbeat = String(
        payload?.Heartbeat ?? ''
      ).trim().toUpperCase();

      if (heartbeat === 'ALIVE') {
        updateStatus(topic, 'ONLINE');

        clearHeartbeatTimer(topic);

        const timer = setTimeout(() => {
          console.log('Heartbeat timeout:', topic);
          updateStatus(topic, 'OFFLINE');
          heartbeatTimers.delete(topic);
        }, HEARTBEAT_TIMEOUT);

        heartbeatTimers.set(topic, timer);
      } else {
        clearHeartbeatTimer(topic);
        updateStatus(topic, 'OFFLINE');
      }
    } catch (error) {
      console.log('Heartbeat parsing error:', error);

      clearHeartbeatTimer(topic);
      updateStatus(topic, 'OFFLINE');
    }
  });

  client.on('error', (error) => {
    console.log('MQTT ERROR:', error.message);
    markAllOffline();
  });

  client.on('reconnect', () => {
    console.log('MQTT RECONNECTING');
    subscribedTopics.clear();
    markAllOffline();
  });

  client.on('offline', () => {
    console.log('MQTT OFFLINE');
    subscribedTopics.clear();
    markAllOffline();
  });

  client.on('close', () => {
    console.log('MQTT CONNECTION CLOSED');
    subscribedTopics.clear();
    markAllOffline();
  });
};

// Call this function from each screen
export const connectHeartbeatMqtt = (
  controllerId: string,
  onStatusChange: StatusCallback
): (() => void) => {
  const topic = getHeartbeatTopic(controllerId);

  // Register this screen for its controller topic
  let listeners = statusListeners.get(topic);

  if (!listeners) {
    listeners = new Set<StatusCallback>();
    statusListeners.set(topic, listeners);
  }

  listeners.add(onStatusChange);

  onStatusChange('OFFLINE');

  // Create connection if it does not already exist
  createMqttConnection();

  // If already connected, subscribe to this new topic
  subscribeToRegisteredTopics();

  // Cleanup when this screen is closed
  const disconnect = () => {
    const currentListeners = statusListeners.get(topic);

    currentListeners?.delete(onStatusChange);

    // Keep the topic subscribed if another screen is listening
    if (currentListeners && currentListeners.size > 0) {
      return;
    }

    statusListeners.delete(topic);
    clearHeartbeatTimer(topic);
    subscribedTopics.delete(topic);

    if (mqttClient?.connected) {
      mqttClient.unsubscribe(topic);
    }

    // Close the connection only when no screens are listening
    if (statusListeners.size === 0 && mqttClient) {
      const client = mqttClient;
      mqttClient = null;
      subscribedTopics.clear();

      client.end(true);
      console.log('MQTT disconnected: no active listeners');
    }
  };

  return disconnect;
};
