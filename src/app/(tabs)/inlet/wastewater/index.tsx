// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   StatusBar,
//   SafeAreaView,
// } from 'react-native';
// import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
// import { router } from 'expo-router';

// export default function WastewaterScreen() {
//   // Toggle states
//   const [solenoidActive, setSolenoidActive] = useState(false);
//   const [inletPumpActive, setInletPumpActive] = useState(false);
//   const [contactorActive, setContactorActive] = useState(false);

//   const Toggle = ({
//     active,
//     onPress,
//   }: {
//     active: boolean;
//     onPress: () => void;
//   }) => (
//     <TouchableOpacity
//       style={[styles.toggleContainer, active ? styles.toggleActive : styles.toggleInactive]}
//       onPress={onPress}
//       activeOpacity={0.8}
//     >
//       <View style={[styles.toggleSide, active && styles.toggleSideActive]}>
//         <Text style={[styles.toggleText, active && styles.toggleTextActive]}>ACTIVE</Text>
//       </View>
//       <View style={[styles.toggleSide, !active && styles.toggleSideActive]}>
//         <Text style={[styles.toggleText, !active && styles.toggleTextActive]}>DEACTIVE</Text>
//       </View>
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor="#fff" />

//       {/* Header */}
//      {/* Header */}
// <View style={styles.header}>
//   <TouchableOpacity
//     style={styles.menuBtn}
//     onPress={() => router.push('/(tabs)/dashboard')}   // ← goes back to dashboard
//     activeOpacity={0.7}
//   >
//     <Ionicons name="arrow-back" size={24} color="#1a1a1a" />
//   </TouchableOpacity>

//   <View style={styles.headerTitle}>
//     <Text style={styles.title}>Inlet / Sensors</Text>
//     <Text style={styles.subtitle}>Automatic Mode</Text>
//   </View>

//   <View style={styles.offlineBadge}>
//     <Text style={styles.offlineText}>Offline</Text>
//   </View>
// </View>

//       <ScrollView
//         style={styles.scroll}
//         contentContainerStyle={styles.scrollContent}
//         showsVerticalScrollIndicator={false}
//       >
//         {/* ========== SYSTEM OVERVIEW ========== */}
//         <View style={styles.card}>
//           <Text style={styles.cardTitle}>System Overview</Text>

//           <TouchableOpacity style={styles.startBtn} activeOpacity={0.85}>
//             <Ionicons name="power" size={20} color="#fff" />
//             <Text style={styles.startBtnText}>START SYSTEM</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.stopBtn} activeOpacity={0.85}>
//             <View style={styles.stopIcon} />
//             <Text style={styles.stopBtnText}>STOP</Text>
//           </TouchableOpacity>
//         </View>

//         {/* ========== SOLENOID VALVES ========== */}
//         <View style={styles.card}>
//           <View style={styles.rowBetween}>
//             <View style={styles.row}>
//               <MaterialCommunityIcons name="pipe-valve" size={26} color="#1e88e5" />
//               <View style={{ marginLeft: 12 }}>
//                 <Text style={styles.sectionTitle}>Solenoid Valves</Text>
//                 <Text style={styles.sectionSub}>2 Valves</Text>
//               </View>
//             </View>
//             <Toggle active={solenoidActive} onPress={() => setSolenoidActive(!solenoidActive)} />
//           </View>

//           <View style={styles.divider} />

//           <View style={styles.itemRow}>
//             <Text style={styles.itemLabel}>Valve 1</Text>
//             <View style={styles.statusRight}>
//               <Text style={styles.statusText}>Closed</Text>
//               <View style={[styles.dot, { backgroundColor: '#9e9e9e' }]} />
//             </View>
//           </View>

//           <View style={styles.itemRow}>
//             <Text style={styles.itemLabel}>Valve 2</Text>
//             <View style={styles.statusRight}>
//               <Text style={styles.statusText}>Closed</Text>
//               <View style={[styles.dot, { backgroundColor: '#9e9e9e' }]} />
//             </View>
//           </View>
//         </View>

//         {/* ========== INLET PUMP 1 ========== */}
//         <View style={styles.card}>
//           <View style={styles.rowBetween}>
//             <View style={styles.row}>
//               <MaterialCommunityIcons name="pump" size={26} color="#1e88e5" />
//               <View style={{ marginLeft: 12 }}>
//                 <Text style={styles.sectionTitle}>Inlet Pump 1</Text>
//                 <Text style={styles.sectionSub}>Disabled</Text>
//               </View>
//             </View>
//             <Toggle active={inletPumpActive} onPress={() => setInletPumpActive(!inletPumpActive)} />
//           </View>

//           <View style={styles.divider} />

//           <View style={styles.itemRow}>
//             <View>
//               <Text style={styles.itemLabelSmall}>Status</Text>
//               <Text style={styles.itemLabel}>Disabled</Text>
//             </View>
//             <View style={{ alignItems: 'flex-end' }}>
//               <Text style={styles.itemLabelSmall}>Since</Text>
//               <Text style={styles.itemLabel}>08:15 AM</Text>
//             </View>
//           </View>
//         </View>

//         {/* ========== CONTACTOR SENSORS ========== */}
//         <View style={styles.card}>
//           <View style={styles.rowBetween}>
//             <View style={styles.row}>
//               <Ionicons name="swap-vertical" size={26} color="#1e88e5" />
//               <View style={{ marginLeft: 12 }}>
//                 <Text style={styles.sectionTitle}>Contactor Sensors</Text>
//                 <Text style={styles.sectionSub}>2 Sensors</Text>
//               </View>
//             </View>
//             <Toggle active={contactorActive} onPress={() => setContactorActive(!contactorActive)} />
//           </View>

//           <View style={styles.divider} />

//           <View style={styles.itemRow}>
//             <Text style={styles.itemLabel}>Contactor 1</Text>
//             <View style={styles.statusRight}>
//               <Text style={styles.statusText}>Inactive</Text>
//               <View style={[styles.dot, { backgroundColor: '#9e9e9e' }]} />
//             </View>
//           </View>

//           <View style={styles.itemRow}>
//             <Text style={styles.itemLabel}>Contactor 2</Text>
//             <View style={styles.statusRight}>
//               <Text style={styles.statusText}>Inactive</Text>
//               <View style={[styles.dot, { backgroundColor: '#9e9e9e' }]} />
//             </View>
//           </View>
//         </View>

//         {/* ========== AUTOMATIC PROCESS ========== */}
//         <View style={styles.card}>
//           <Text style={styles.cardTitle}>Automatic Process</Text>

//           {/* Step 01 */}
//           <View style={styles.processRow}>
//             <View style={[styles.stepCircle, styles.stepOn]}>
//               <Text style={styles.stepNumber}>01</Text>
//             </View>
//             <MaterialCommunityIcons name="pipe-valve" size={20} color="#1e88e5" style={{ marginHorizontal: 10 }} />
//             <Text style={styles.processLabel}>Solenoid Valve</Text>
//             <View style={styles.processStatus}>
//               <Text style={[styles.processStatusText, { color: '#2e7d32' }]}>ON</Text>
//               <View style={[styles.dot, { backgroundColor: '#2e7d32' }]} />
//             </View>
//           </View>

//           {/* Step 02 */}
//           <View style={styles.processRow}>
//             <View style={[styles.stepCircle, styles.stepOn]}>
//               <Text style={styles.stepNumber}>02</Text>
//             </View>
//             <MaterialCommunityIcons name="pump" size={20} color="#1e88e5" style={{ marginHorizontal: 10 }} />
//             <Text style={styles.processLabel}>Inlet Pump</Text>
//             <View style={styles.processStatus}>
//               <Text style={[styles.processStatusText, { color: '#2e7d32' }]}>ON</Text>
//               <View style={[styles.dot, { backgroundColor: '#2e7d32' }]} />
//             </View>
//           </View>

//           {/* Step 03 */}
//           <View style={styles.processRow}>
//             <View style={[styles.stepCircle, styles.stepOn]}>
//               <Text style={styles.stepNumber}>03</Text>
//             </View>
//             <Ionicons name="wifi" size={20} color="#1e88e5" style={{ marginHorizontal: 10 }} />
//             <Text style={styles.processLabel}>Control Sensor</Text>
//             <View style={styles.processStatus}>
//               <Text style={[styles.processStatusText, { color: '#2e7d32' }]}>Detection ON</Text>
//               <View style={[styles.dot, { backgroundColor: '#2e7d32' }]} />
//             </View>
//           </View>

//           {/* Step 04 */}
//           <View style={styles.processRow}>
//             <View style={[styles.stepCircle, styles.stepOn]}>
//               <Text style={styles.stepNumber}>04</Text>
//             </View>
//             <MaterialCommunityIcons name="view-grid" size={20} color="#1e88e5" style={{ marginHorizontal: 10 }} />
//             <Text style={styles.processLabel}>Contactor Sensor</Text>
//             <View style={styles.processStatus}>
//               <Text style={[styles.processStatusText, { color: '#2e7d32' }]}>Detection ON</Text>
//               <View style={[styles.dot, { backgroundColor: '#2e7d32' }]} />
//             </View>
//           </View>

//           {/* Step 05 */}
//           <View style={styles.processRow}>
//             <View style={[styles.stepCircle, styles.stepOff]}>
//               <Text style={[styles.stepNumber, { color: '#c62828' }]}>05</Text>
//             </View>
//             <MaterialCommunityIcons name="pump" size={20} color="#1e88e5" style={{ marginHorizontal: 10 }} />
//             <Text style={styles.processLabel}>Inlet Pump 1</Text>
//             <View style={styles.processStatus}>
//               <Text style={[styles.processStatusText, { color: '#c62828' }]}>OFF</Text>
//               <View style={[styles.dot, { backgroundColor: '#c62828' }]} />
//             </View>
//           </View>
//         </View>

//         {/* ========== TANK FILLING ========== */}
//         <View style={styles.card}>
//           <Text style={styles.cardTitle}>Tank Filling</Text>

//           <View style={styles.tankRow}>
//             <Text style={styles.tankLabel}>Wastewater Tank</Text>
//             <Text style={styles.tankPercent}>65%</Text>
//           </View>
//           <View style={styles.progressBg}>
//             <View style={[styles.progressFill, { width: '65%', backgroundColor: '#1e88e5' }]} />
//           </View>

//           <View style={[styles.tankRow, { marginTop: 18 }]}>
//             <Text style={styles.tankLabel}>Normal Water Tank</Text>
//             <Text style={styles.tankPercent}>42%</Text>
//           </View>
//           <View style={styles.progressBg}>
//             <View style={[styles.progressFill, { width: '42%', backgroundColor: '#26a69a' }]} />
//           </View>
//         </View>

//         {/* ========== LOG ========== */}
//         <View style={styles.card}>
//           <View style={styles.rowBetween}>
//             <View style={styles.row}>
//               <Ionicons name="document-text-outline" size={22} color="#00897b" />
//               <View style={{ marginLeft: 10 }}>
//                 <Text style={styles.sectionTitle}>Log</Text>
//                 <Text style={styles.sectionSub}>Recent Activity</Text>
//               </View>
//             </View>
//             <TouchableOpacity>
//               <Text style={styles.viewAll}>View All ›</Text>
//             </TouchableOpacity>
//           </View>

//           <View style={styles.divider} />

//           <TouchableOpacity style={styles.logRow}>
//             <Text style={styles.logTime}>9:15 AM</Text>
//             <Text style={styles.logText}>Inlet Pump 1 Started</Text>
//             <Ionicons name="chevron-forward" size={18} color="#bdbdbd" />
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.logRow}>
//             <Text style={styles.logTime}>9:12 AM</Text>
//             <Text style={styles.logText}>Valve 1 Opened</Text>
//             <Ionicons name="chevron-forward" size={18} color="#bdbdbd" />
//           </TouchableOpacity>
//         </View>

//         <View style={{ height: 40 }} />
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f5f7fa',
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     backgroundColor: '#fff',
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   menuBtn: {
//     padding: 4,
//   },
//   headerTitle: {
//     flex: 1,
//     alignItems: 'center',
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: '700',
//     color: '#1a1a1a',
//   },
//   subtitle: {
//     fontSize: 13,
//     color: '#00897b',
//     marginTop: 2,
//   },
//   offlineBadge: {
//     backgroundColor: '#616161',
//     paddingHorizontal: 12,
//     paddingVertical: 5,
//     borderRadius: 20,
//   },
//   offlineText: {
//     color: '#fff',
//     fontSize: 12,
//     fontWeight: '600',
//   },
//   scroll: {
//     flex: 1,
//   },
//   scrollContent: {
//     padding: 16,
//   },
//   card: {
//     backgroundColor: '#fff',
//     borderRadius: 14,
//     padding: 16,
//     marginBottom: 14,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.05,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   cardTitle: {
//     fontSize: 16,
//     fontWeight: '700',
//     color: '#1a1a1a',
//     marginBottom: 14,
//   },
//   startBtn: {
//     backgroundColor: '#2e7d32',
//     borderRadius: 10,
//     height: 52,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 12,
//   },
//   startBtnText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: '700',
//     marginLeft: 8,
//   },
//   stopBtn: {
//     borderWidth: 1.5,
//     borderColor: '#ef5350',
//     borderRadius: 10,
//     height: 48,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   stopIcon: {
//     width: 12,
//     height: 12,
//     backgroundColor: '#ef5350',
//     borderRadius: 2,
//     marginRight: 8,
//   },
//   stopBtnText: {
//     color: '#ef5350',
//     fontSize: 15,
//     fontWeight: '700',
//   },
//   row: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   rowBetween: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },
//   sectionTitle: {
//     fontSize: 15,
//     fontWeight: '600',
//     color: '#1a1a1a',
//   },
//   sectionSub: {
//     fontSize: 12,
//     color: '#757575',
//     marginTop: 2,
//   },
//   toggleContainer: {
//     flexDirection: 'row',
//     borderRadius: 8,
//     overflow: 'hidden',
//     borderWidth: 1,
//     borderColor: '#e0e0e0',
//   },
//   toggleActive: {},
//   toggleInactive: {},
//   toggleSide: {
//     paddingHorizontal: 10,
//     paddingVertical: 6,
//     backgroundColor: '#f5f5f5',
//   },
//   toggleSideActive: {
//     backgroundColor: '#00897b',
//   },
//   toggleText: {
//     fontSize: 11,
//     fontWeight: '600',
//     color: '#757575',
//   },
//   toggleTextActive: {
//     color: '#fff',
//   },
//   divider: {
//     height: 1,
//     backgroundColor: '#eee',
//     marginVertical: 14,
//   },
//   itemRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   itemLabel: {
//     fontSize: 14,
//     color: '#424242',
//   },
//   itemLabelSmall: {
//     fontSize: 12,
//     color: '#9e9e9e',
//     marginBottom: 2,
//   },
//   statusRight: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   statusText: {
//     fontSize: 14,
//     color: '#616161',
//     marginRight: 8,
//   },
//   dot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//   },
//   processRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 16,
//   },
//   stepCircle: {
//     width: 32,
//     height: 32,
//     borderRadius: 16,
//     borderWidth: 2,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   stepOn: {
//     borderColor: '#2e7d32',
//   },
//   stepOff: {
//     borderColor: '#c62828',
//   },
//   stepNumber: {
//     fontSize: 13,
//     fontWeight: '700',
//     color: '#2e7d32',
//   },
//   processLabel: {
//     flex: 1,
//     fontSize: 14,
//     color: '#424242',
//   },
//   processStatus: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   processStatusText: {
//     fontSize: 13,
//     fontWeight: '600',
//     marginRight: 6,
//   },
//   tankRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 6,
//   },
//   tankLabel: {
//     fontSize: 14,
//     color: '#424242',
//   },
//   tankPercent: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#1a1a1a',
//   },
//   progressBg: {
//     height: 8,
//     backgroundColor: '#e0e0e0',
//     borderRadius: 4,
//     overflow: 'hidden',
//   },
//   progressFill: {
//     height: '100%',
//     borderRadius: 4,
//   },
//   viewAll: {
//     fontSize: 13,
//     color: '#00897b',
//     fontWeight: '600',
//   },
//   logRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: '#f0f0f0',
//   },
//   logTime: {
//     width: 70,
//     fontSize: 13,
//     color: '#757575',
//   },
//   logText: {
//     flex: 1,
//     fontSize: 14,
//     color: '#424242',
//   },
// });




import React, {
  useCallback,
  useContext,
  useState,
} from 'react';
import {
  connectHeartbeatMqtt,
  HeartbeatStatus,
} from '@/api/mqttHeartbeat';

import { CustomSnackBarContext } from '@/contexts/CustomSnackBarContext';

import {

  View,

  Text,

  StyleSheet,

  ScrollView,

  TouchableOpacity,

  StatusBar,

  SafeAreaView,

} from 'react-native';

import {

  Ionicons,

  MaterialCommunityIcons,

} from '@expo/vector-icons';

import { router } from 'expo-router';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { useFocusEffect } from '@react-navigation/native';

import {

  getStageStatus,

  startTreatmentStage,

  stopTreatmentStage,

  getStageProcessLogs,

} from '@/api/inletApi';

const getApiErrorMessage = (error: any): string => {
  const data = error?.response?.data;

  if (typeof data === 'string') {
    return data;
  }

  return (
    data?.message ||
    data?.detail ||
    data?.error ||
    error?.message ||
    'Something went wrong. Please try again.'
  );
};

export default function WastewaterScreen() {

  const { showSnackBar } = useContext(CustomSnackBarContext);
  // Toggle states - UI kept unchanged

  const [solenoidActive, setSolenoidActive] = useState(false);
  const [flowSensorActive, setFlowSensorActive] = useState(false);

  const [inletPumpActive, setInletPumpActive] = useState(false);

  const [contactorActive, setContactorActive] = useState(false);


  const [isSystemRunning, setIsSystemRunning] = useState(false);


  // API data

  const [stageData, setStageData] = useState<any>(null);


  // Automatic Process data from API

const automaticProcesses = stageData?.timeline || [];


  const [processLogs, setProcessLogs] = useState<any[]>([]);


  const [heartbeatStatus, setHeartbeatStatus] =
  useState<HeartbeatStatus>('OFFLINE');

  // MQTT Heartbeat Connection
useFocusEffect(
  useCallback(() => {

    console.log('Connecting MQTT Heartbeat...');

    const disconnect = connectHeartbeatMqtt(
      (status: HeartbeatStatus) => {

        console.log('Controller Heartbeat Status:', status);

        setHeartbeatStatus(status);

      }
    );

    return () => {

      console.log('Disconnecting MQTT Heartbeat...');

      disconnect();

      setHeartbeatStatus('OFFLINE');

    };

  }, [])
);



  const fetchStageStatus = useCallback(async () => {
  try {
    const stageId = await AsyncStorage.getItem('selectedStageId');

    if (!stageId) return;

    const numericStageId = Number(stageId);

    if (isNaN(numericStageId)) return;

    const response = await getStageStatus(numericStageId);

    if (response?.success && response?.data) {
      setStageData(response.data);

      const stageStatus = String(
        response.data?.status || ''
      ).toUpperCase();

      if (stageStatus === 'RUNNING') {
        setIsSystemRunning(true);
      } else if (stageStatus === 'COMPLETED') {
        setIsSystemRunning(false);
      }
    }

  } catch (error: any) {
    console.log(
      'Stage Status Fetch Error:',
      error.response?.data || error.message
    );
  }
}, []);


  const fetchStageProcessLogs = useCallback(async () => {

    try {

      const stageId = await AsyncStorage.getItem(

        'selectedStageId'

      );


      console.log('================================');

      console.log('Process Logs Stage ID:', stageId);

      console.log('================================');


      if (!stageId) {

        console.log('❌ Stage ID not found');

        return;

      }


      const numericStageId = Number(stageId);


      if (isNaN(numericStageId)) {

        console.log('❌ Invalid Stage ID:', stageId);

        return;

      }


      const response = await getStageProcessLogs(

        numericStageId

      );


      console.log(

        'Process Logs Response:',

        JSON.stringify(response, null, 2)

      );


      if (response?.success && Array.isArray(response?.data)) {

        setProcessLogs(response.data);

      } else {

        setProcessLogs([]);

      }

    } catch (error: any) {

      console.log(

        '❌ Process Logs Error:',

        error.response?.data || error.message

      );

    }

  }, []);


const handleStartSystem = async () => {
  try {
    if (isSystemRunning) {
      return;
    }

    const stageId = await AsyncStorage.getItem('selectedStageId');

    if (!stageId) {
      showSnackBar('Wastewater Stage ID not found.', 'error');
      return;
    }

    const numericStageId = Number(stageId);

    if (isNaN(numericStageId)) {
      showSnackBar('Invalid Wastewater Stage ID.', 'error');
      return;
    }

    const response = await startTreatmentStage(numericStageId);

    console.log(
      'Start System API Response:',
      JSON.stringify(response, null, 2)
    );

    if (response?.success === true) {
      const status = String(
        response.data?.status || ''
      ).toUpperCase();

      if (status === 'RUNNING') {
        setIsSystemRunning(true);
      }

      showSnackBar(
        response.message ||
        response.data?.message ||
        'Treatment stage started successfully!',
        'success'
      );

      await fetchStageStatus();
    } else {
      showSnackBar(
        response?.message ||
        response?.data?.message ||
        'Failed to start treatment stage.',
        'error'
      );
    }
  } catch (error: any) {
    console.log(
      'Start System Error:',
      error.response?.data || error.message
    );

    showSnackBar(getApiErrorMessage(error), 'error');
  }
};

  // const handleStartSystem = async () => {

  //   try {

  //     // Prevent multiple clicks

  //     if (isSystemRunning) {

  //       return;

  //     }


  //     const stageId = await AsyncStorage.getItem(

  //       'selectedStageId'

  //     );



  //     console.log(

  //       'Start System - Stage ID:',

  //       stageId

  //     );


  //     if (!stageId) {

  //       console.log(

  //         '❌ Waste Water Stage ID not found'

  //       );

  //       return;

  //     }


  //     const numericStageId = Number(stageId);


  //     if (isNaN(numericStageId)) {

  //       console.log(

  //         '❌ Invalid Stage ID:',

  //         stageId

  //       );

  //       return;

  //     }


  //     console.log(

  //       '🚀 Starting Treatment Stage:',

  //       numericStageId

  //     );


  //     const response = await startTreatmentStage(

  //       numericStageId

  //     );


  //     console.log(

  //       '✅ Start System Response:',

  //       JSON.stringify(

  //         response,

  //         null,

  //         2

  //       )

  //     );


  //     if (response?.success) {

  //       const status = String(

  //         response.data?.status || ''

  //       ).toUpperCase();


  //       console.log(

  //         'Stage Status After Start:',

  //         status

  //       );


  //       // Disable button while stage is running

  //       if (status === 'RUNNING') {

  //         setIsSystemRunning(true);

  //       }


  //       // Get latest stage data

  //       await fetchStageStatus();

  //     }

  //   } catch (error: any) {

  //     console.log(

  //       '❌ Start System Error:',

  //       error.response?.data ||

  //       error.message

  //     );

  //   }

  // };


  const handleStopSystem = async () => {

    try {

      const stageId = await AsyncStorage.getItem('selectedStageId');


      if (!stageId) {

        console.log('❌ Stage ID not found');

        return;

      }


      const numericStageId = Number(stageId);


      if (isNaN(numericStageId)) {

        console.log('❌ Invalid Stage ID');

        return;

      }


      console.log('🛑 Stopping Treatment Stage:', numericStageId);


      const response = await stopTreatmentStage(numericStageId);


      console.log(

        'Stop Stage API Response:',

        JSON.stringify(response, null, 2)

      );


      if (response?.success) {

        console.log('✅ Treatment stage stopped successfully');


        // Enable START button again

        setIsSystemRunning(false);


        // Refresh stage status

        await fetchStageStatus();

      } else {

        console.log('❌ Stop failed:', response?.message);

      }

    } catch (error: any) {

      console.log(

        '❌ Stop System Error:',

        error.response?.data || error.message

      );

    }

  };


  // useFocusEffect(

  // useCallback(() => {

  // fetchStageStatus();

  // }, [fetchStageStatus])

  // );


  const formatTime = (timestamp?: string) => {

    if (!timestamp) return '--';


    const date = new Date(timestamp);


    return date.toLocaleTimeString('en-US', {

      hour: '2-digit',

      minute: '2-digit',

      second: '2-digit',

      hour12: true,

    });

  };


  const formatOnlyTime = (time?: string) => {

    if (!time) {

      return '--';

    }


    const [hours, minutes, seconds] = time.split(':');


    const date = new Date();

    date.setHours(

      Number(hours),

      Number(minutes),

      Number(seconds || 0)

    );


    return date.toLocaleTimeString('en-US', {

      hour: '2-digit',

      minute: '2-digit',

      second: '2-digit',

      hour12: true,

    });

  };


  useFocusEffect(

    useCallback(() => {

      fetchStageStatus();

      fetchStageProcessLogs();


      const interval = setInterval(() => {

        fetchStageStatus();

        fetchStageProcessLogs();

      }, 5000);


      return () => {

        clearInterval(interval);

      };

    }, [

      fetchStageStatus,

      fetchStageProcessLogs,

    ])

  );


  // Get equipment from API response

// Get equipment from API response
const equipment = stageData?.equipment || [];

// Solenoid Valves
const valves = equipment.filter(
  (item: any) =>
    item.equipment_type === 'Solenoid Valves'
);

// Flow Sensor
const flowSensors = equipment.filter(
  (item: any) =>
    item.equipment_type === 'Flow Sensor'
);

// Inlet Pump
const inletPump = equipment.find(
  (item: any) =>
    item.equipment_type === 'Inlet Pump'
);

// Contactor Sensors (Level Sensors)
const levelSensors = equipment.filter(
  (item: any) =>
    item.equipment_type === 'Level Sensor'
);

const solenoidValveTitle =
  valves[0]?.equipment_type || '';

const flowSensorTitle =
  flowSensors[0]?.equipment_type || '';

const inletPumpTitle =
  inletPump?.equipment_type || '';

const levelSensorTitle =
  levelSensors[0]?.equipment_type || '';

const Toggle = ({ active }: { active: boolean }) => (
  <View style={styles.toggleContainer}>

    <View
      style={[
        styles.toggleSide,
        active && styles.toggleSideActive,
      ]}
    >
      <Text
        style={[
          styles.toggleText,
          active && styles.toggleTextActive,
        ]}
      >
        ACTIVE
      </Text>
    </View>

    <View
      style={[
        styles.toggleSide,
        !active && styles.toggleSideActive,
      ]}
    >
      <Text
        style={[
          styles.toggleText,
          !active && styles.toggleTextActive,
        ]}
      >
        INACTIVE
      </Text>
    </View>

  </View>
);


  return (

    <SafeAreaView style={styles.container}>

      <StatusBar

        barStyle="dark-content"

        backgroundColor="#fff"

      />


      {/* Header */}

      <View style={styles.header}>

        <TouchableOpacity

          style={styles.menuBtn}

          onPress={() =>

            router.push('/(tabs)/dashboard')

          }

          activeOpacity={0.7}

        >

          <Ionicons

            name="arrow-back"

            size={24}

            color="#1a1a1a"

          />

        </TouchableOpacity>


        <View style={styles.headerTitle}>

          <Text style={styles.title}>

            Inlet / Sensors

          </Text>


          <Text style={styles.subtitle}>

            Automatic Mode

          </Text>

        </View>


      <View
  style={[
    styles.offlineBadge,
    heartbeatStatus === 'ONLINE'
      ? styles.onlineBadge
      : styles.offlineBadge,
  ]}
>

  <View
    style={[
      styles.heartbeatDot,
      {
        backgroundColor:
          heartbeatStatus === 'ONLINE'
            ? '#16A34A'
            : '#DC2626',
      },
    ]}
  />

  <Text
    style={[
      styles.offlineText,
      {
        color:
          heartbeatStatus === 'ONLINE'
            ? '#16A34A'
            : '#DC2626',
      },
    ]}
  >
    {heartbeatStatus === 'ONLINE' ? 'Online' : 'Offline'}

  </Text>

</View>

      </View>


      <ScrollView

        style={styles.scroll}

        contentContainerStyle={styles.scrollContent}

        showsVerticalScrollIndicator={false}

      >

        {/* ========== SYSTEM OVERVIEW ========== */}

        <View style={styles.card}>

          <Text style={styles.cardTitle}>

            System Overview

          </Text>


          <TouchableOpacity

            style={[

              styles.startBtn,

              isSystemRunning && styles.startBtnDisabled,

            ]}

            activeOpacity={0.85}

            onPress={handleStartSystem}

            disabled={isSystemRunning}

          >

            <Ionicons

              name="power"

              size={20}

              color="#fff"

            />


            <Text style={styles.startBtnText}>

              {isSystemRunning

                ? 'SYSTEM RUNNING'

                : 'START SYSTEM'}

            </Text>

          </TouchableOpacity>


          <TouchableOpacity

            style={styles.stopBtn}

            activeOpacity={0.85}

            onPress={handleStopSystem}

          >

            <Ionicons name="stop" size={20} color="#fff" />


            <Text style={styles.stopBtnText}>

              STOP SYSTEM

            </Text>

          </TouchableOpacity>

        </View>


        {/* ========== SOLENOID VALVES ========== */}

        <View style={styles.card}>

          <View style={styles.rowBetween}>

            <View style={styles.row}>

              <MaterialCommunityIcons

                name="pipe-valve"

                size={26}

                color="#1e88e5"

              />


              <View style={{ marginLeft: 12 }}>

              <Text style={styles.sectionTitle}>
  {solenoidValveTitle}
</Text>


                <Text style={styles.sectionSub}>

                  {valves.length} Valves

                </Text>

              </View>

            </View>


            <Toggle

              active={

                valves.some(

                  (valve: any) =>

                    String(valve.status).toUpperCase() ===

                    'ACTIVE'

                )

              }

             

            />

          </View>


          <View style={styles.divider} />


          {valves.map((valve: any) => {

            const isOn =

              String(valve.current_state).toUpperCase() ===

              'ON';


            return (

              <View

                style={styles.itemRow}

                key={valve.id}

              >

                <Text style={styles.itemLabel}>

                  {valve.name}

                </Text>


                <View style={styles.statusRight}>

                  <Text

                    style={[

                      styles.statusText,

                      {

                        color: isOn

                          ? '#2e7d32'

                          : '#616161',

                      },

                    ]}

                  >

                    {isOn ? 'Open' : 'Closed'}

                  </Text>


                  <View

                    style={[

                      styles.dot,

                      {

                        backgroundColor: isOn

                          ? '#2e7d32'

                          : '#9e9e9e',

                      },

                    ]}

                  />

                </View>

              </View>

            );

          })}

        </View>

        {/* ========== FLOW SENSOR ========== */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={styles.row}>
              <MaterialCommunityIcons
                name="water-pump"
                size={26}
                color="#1e88e5"
              />

              <View style={{ marginLeft: 12 }}>
             <Text style={styles.sectionTitle}>
  {flowSensorTitle}
</Text>

                <Text style={styles.sectionSub}>
                  {flowSensors.length} Sensor
                  {flowSensors.length !== 1 ? 's' : ''}
                </Text>
              </View>
            </View>

            <Toggle
              active={
                flowSensors.some(
                  (sensor: any) =>
                    String(sensor.status).toUpperCase() ===
                    'ACTIVE'
                )
              }
            
            />
          </View>

          <View style={styles.divider} />

          {flowSensors.map((sensor: any) => {
            const isOn =
              String(sensor.current_state).toUpperCase() ===
              'ON';

            return (
              <View
                style={styles.itemRow}
                key={sensor.id}
              >
                <Text style={styles.itemLabel}>
                  {sensor.name}
                </Text>

                <View style={styles.statusRight}>
                  <Text
                    style={[
                      styles.statusText,
                      {
                        color: isOn
                          ? '#2e7d32'
                          : '#616161',
                      },
                    ]}
                  >
                    {isOn ? 'Open' : 'Closed'}
                  </Text>

                  <View
                    style={[
                      styles.dot,
                      {
                        backgroundColor: isOn
                          ? '#2e7d32'
                          : '#9e9e9e',
                      },
                    ]}
                  />
                </View>
              </View>
            );
          })}
        </View>


        {/* ========== INLET PUMP 1 ========== */}

        <View style={styles.card}>

          <View style={styles.rowBetween}>

            <View style={styles.row}>

              <MaterialCommunityIcons

                name="pump"

                size={26}

                color="#1e88e5"

              />


              <View style={{ marginLeft: 12 }}>

              <Text style={styles.sectionTitle}>
  {inletPumpTitle}
</Text>


                <Text style={styles.sectionSub}>

                  {inletPump?.status || 'INACTIVE'}

                </Text>

              </View>

            </View>


            <Toggle

              active={

                String(inletPump?.status).toUpperCase() ===

                'ACTIVE'

              }

            

            />

          </View>


          <View style={styles.divider} />


          <View style={styles.itemRow}>

            <View>

              <Text style={styles.itemLabelSmall}>

                Status

              </Text>


              <Text style={styles.itemLabel}>

                {inletPump?.current_state || '--'}

              </Text>

            </View>


            <View

              style={{ alignItems: 'flex-end' }}

            >

              <Text style={styles.itemLabelSmall}>

                {String(

                  inletPump?.current_state

                ).toUpperCase() === 'ON'

                  ? 'Start Time'

                  : 'End Time'}

              </Text>


              <Text style={styles.itemLabel}>

                {String(inletPump?.current_state).toUpperCase() === 'ON'

                  ? formatOnlyTime(inletPump?.start_time)

                  : formatOnlyTime(inletPump?.end_time)}

              </Text>

            </View>

          </View>

        </View>


        {/* ========== CONTACTOR SENSORS ========== */}

        <View style={styles.card}>

          <View style={styles.rowBetween}>

            <View style={styles.row}>

              <Ionicons

                name="swap-vertical"

                size={26}

                color="#1e88e5"

              />


              <View style={{ marginLeft: 12 }}>

              <Text style={styles.sectionTitle}>
  {levelSensorTitle}
</Text>


                <Text style={styles.sectionSub}>

                  {levelSensors.length} Sensors

                </Text>

              </View>

            </View>


            <Toggle

              active={

                levelSensors.some(

                  (sensor: any) =>

                    String(sensor.status).toUpperCase() ===

                    'ACTIVE'

                )

              }


            />

          </View>


          <View style={styles.divider} />


          {levelSensors.map((sensor: any) => {

            const isOn =

              String(sensor.current_state).toUpperCase() ===

              'ON';


            return (

              <View

                style={styles.itemRow}

                key={sensor.id}

              >

                <Text style={styles.itemLabel}>

                  {sensor.name}

                </Text>


                <View style={styles.statusRight}>

                  <Text

                    style={[

                      styles.statusText,

                      {

                        color: isOn

                          ? '#2e7d32'

                          : '#616161',

                      },

                    ]}

                  >

                    {sensor.current_state || '--'}

                  </Text>


                  <View

                    style={[

                      styles.dot,

                      {

                        backgroundColor: isOn

                          ? '#2e7d32'

                          : '#9e9e9e',

                      },

                    ]}

                  />

                </View>

              </View>

            );

          })}

        </View>


       
{/* ========== AUTOMATIC PROCESS ========== */}

<View style={styles.card}>

  <Text style={styles.cardTitle}>
    Automatic Process
  </Text>

  {automaticProcesses.length > 0 ? (

    automaticProcesses.map((item: any, index: number) => {

      const eventName = String(item.event || '')
        .replace(/_/g, ' ');

      const result = String(item.result || '').toUpperCase();

      const isOn = result === 'ON';
      const isOff = result === 'OFF';
      const isCompleted = item.event === 'CYCLE_COMPLETED';

      const getEventIcon = () => {
        switch (item.event) {
          case 'VALVE_OPENED':
          case 'VALVE_CLOSED':
          case 'VALVE_CLOSING_DELAY':
            return 'pipe-valve';

          case 'PUMP_STARTED':
          case 'PUMP_STOPPED':
            return 'pump';

          case 'SENSORS_ACTIVATED':
          case 'SENSORS_OFF':
            return 'access-point';

          case 'CYCLE_COMPLETED':
            return 'check-circle';

          case 'COMMAND_RECEIVED':
            return 'message-text';

          default:
            return 'cog-outline';
        }
      };

      const eventColor = isCompleted
        ? '#16A34A'
        : isOn
        ? '#16A34A'
        : isOff
        ? '#DC2626'
        : '#1e88e5';

      return (
        <View
          key={`${item.event}-${item.timestamp}-${index}`}
          style={styles.processRow}
        >

          {/* Event Number */}
          <View style={styles.processNumber}>
            <Text style={styles.processNumberText}>
              {String(index + 1).padStart(2, '0')}
            </Text>
          </View>

          {/* Event Icon */}
          <View style={styles.processIcon}>
            <MaterialCommunityIcons
              name={getEventIcon() as any}
              size={20}
              color={eventColor}
            />
          </View>

          {/* Event and Equipment Details */}
          <View style={styles.processInfo}>

            <Text style={styles.processTitle}>
              {eventName}
            </Text>

            <Text style={styles.processType}>
              {item.equipment?.name || 'System Event'}
            </Text>

            {item.equipment?.code ? (
              <Text style={styles.processType}>
                {item.equipment.code}
              </Text>
            ) : null}

          </View>

          {/* Result and Timestamp */}
          <View style={styles.processStatusContainer}>

            <Text
              style={[
                styles.processState,
                { color: eventColor },
              ]}
            >
              {result || (isCompleted ? 'COMPLETED' : '--')}
            </Text>

            <Text style={styles.processTimeLabel}>
              Timestamp
            </Text>

            <Text style={styles.processTime}>
              {formatTime(item.timestamp)}
            </Text>

          </View>

        </View>
      );
    })

  ) : (

    <Text style={styles.itemLabel}>
      No automatic process timeline available.
    </Text>

  )}

</View>

{/* ========== END AUTOMATIC PROCESS ========== */}


        {/* ========== TANK FILLING ========== */}

        <View style={styles.card}>

          <Text style={styles.cardTitle}>

            Tank Filling

          </Text>


          <View style={styles.tankRow}>

            <Text style={styles.tankLabel}>

              Wastewater Tank

            </Text>


            <Text style={styles.tankPercent}>

              65%

            </Text>

          </View>


          <View style={styles.progressBg}>

            <View

              style={[

                styles.progressFill,

                {

                  width: '65%',

                  backgroundColor: '#1e88e5',

                },

              ]}

            />

          </View>


          <View

            style={[

              styles.tankRow,

              { marginTop: 18 },

            ]}

          >

            <Text style={styles.tankLabel}>

              Normal Water Tank

            </Text>


            <Text style={styles.tankPercent}>

              42%

            </Text>

          </View>


          <View style={styles.progressBg}>

            <View

              style={[

                styles.progressFill,

                {

                  width: '42%',

                  backgroundColor: '#26a69a',

                },

              ]}

            />

          </View>

        </View>


        {/* ========== LOG ========== */}

        <View style={styles.card}>

          <View style={styles.rowBetween}>

            <View style={styles.row}>

              <Ionicons

                name="document-text-outline"

                size={22}

                color="#00897b"

              />


              <View style={{ marginLeft: 10 }}>

                <Text style={styles.sectionTitle}>

                  Log

                </Text>


                <Text style={styles.sectionSub}>

                  Recent Activity

                </Text>

              </View>

            </View>


            <TouchableOpacity>

              <Text style={styles.viewAll}>

                View All ›

              </Text>

            </TouchableOpacity>

          </View>


          <View style={styles.divider} />




          {processLogs.map((log: any) => (

            <TouchableOpacity

              style={styles.logRow}

              key={log.id}

            >

              <Text style={styles.logTime}>

                {log.started_at

                  ? formatTime(log.started_at)

                  : '--'}

              </Text>


              <Text style={styles.logText}>

                {log.process_name}

              </Text>


              <Ionicons

                name="chevron-forward"

                size={18}

                color="#bdbdbd"

              />

            </TouchableOpacity>

          ))}

        </View>


        <View style={{ height: 40 }} />

      </ScrollView>

    </SafeAreaView>

  );

}


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },


  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },


  menuBtn: {
   padding: 4,
  },


  headerTitle: {
    flex: 1,
    alignItems: 'center',
  },


  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
  },

  subtitle: {
    fontSize: 13,
    color: '#00897b',
    marginTop: 2,
  },


  offlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#aa11112f',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },


  offlineText: {

    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    padding: 16,
  },

  card: {
    backgroundColor: '#fff',

    borderRadius: 14,

    padding: 16,

    marginBottom: 14,

    shadowColor: '#000',

    shadowOffset: {

      width: 0,

      height: 1,

    },

    shadowOpacity: 0.05,

    shadowRadius: 4,

    elevation: 2,

  },


  cardTitle: {

    fontSize: 16,

    fontWeight: '700',

    color: '#1a1a1a',

    marginBottom: 14,

  },


  startBtn: {

    backgroundColor: '#2e7d32',

    borderRadius: 10,

    height: 52,

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'center',

    marginBottom: 12,

  },


  startBtnText: {

    color: '#fff',

    fontSize: 16,

    fontWeight: '700',

    marginLeft: 8,

  },


  stopBtn: {

    borderWidth: 1.5,

    borderColor: '#ef5350',

    borderRadius: 10,

    height: 48,

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'center',

  },


  stopIcon: {

    width: 12,

    height: 12,

    backgroundColor: '#ef5350',

    borderRadius: 2,

    marginRight: 8,

  },


  stopBtnText: {

    color: '#ef5350',

    fontSize: 15,

    fontWeight: '700',

  },


  row: {

    flexDirection: 'row',

    alignItems: 'center',

  },


  rowBetween: {

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-between',

  },


  sectionTitle: {

    fontSize: 15,

    fontWeight: '600',

    color: '#1a1a1a',

  },


  sectionSub: {

    fontSize: 12,

    color: '#757575',

    marginTop: 2,

  },


  toggleContainer: {

    flexDirection: 'row',

    borderRadius: 8,

    overflow: 'hidden',

    borderWidth: 1,

    borderColor: '#e0e0e0',

  },


  toggleActive: {},


  toggleInactive: {},


  toggleSide: {

    paddingHorizontal: 10,

    paddingVertical: 6,

    backgroundColor: '#f5f5f5',

  },


  toggleSideActive: {

    backgroundColor: '#00897b',

  },


  toggleText: {

    fontSize: 11,

    fontWeight: '600',

    color: '#757575',

  },


  toggleTextActive: {

    color: '#fff',

  },


  divider: {

    height: 1,

    backgroundColor: '#eee',

    marginVertical: 14,

  },


  itemRow: {

    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',

    marginBottom: 12,

  },


  itemLabel: {

    fontSize: 14,

    color: '#424242',

  },


  itemLabelSmall: {

    fontSize: 12,

    color: '#9e9e9e',

    marginBottom: 2,

  },


  statusRight: {

    flexDirection: 'row',

    alignItems: 'center',

  },


  statusText: {

    fontSize: 14,

    color: '#616161',

    marginRight: 8,

  },


  dot: {

    width: 8,

    height: 8,

    borderRadius: 4,

  },


  processRow: {

    flexDirection: 'row',

    alignItems: 'center',

    marginBottom: 16,

  },


  stepCircle: {

    width: 32,

    height: 32,

    borderRadius: 16,

    borderWidth: 2,

    alignItems: 'center',

    justifyContent: 'center',

  },


  stepOn: {

    borderColor: '#2e7d32',

  },


  stepOff: {

    borderColor: '#c62828',

  },


  stepNumber: {

    fontSize: 13,

    fontWeight: '700',

    color: '#2e7d32',

  },


  processLabel: {

    flex: 1,

    fontSize: 14,

    color: '#424242',

  },


  processStatus: {

    flexDirection: 'row',

    alignItems: 'center',

  },


  processStatusText: {

    fontSize: 13,

    fontWeight: '600',

    marginRight: 6,

  },


  tankRow: {

    flexDirection: 'row',

    justifyContent: 'space-between',

    marginBottom: 6,

  },


  tankLabel: {

    fontSize: 14,

    color: '#424242',

  },


  tankPercent: {

    fontSize: 14,

    fontWeight: '600',

    color: '#1a1a1a',

  },


  progressBg: {

    height: 8,

    backgroundColor: '#e0e0e0',

    borderRadius: 4,

    overflow: 'hidden',

  },


  progressFill: {

    height: '100%',

    borderRadius: 4,

  },


  viewAll: {

    fontSize: 13,

    color: '#00897b',

    fontWeight: '600',

  },


  logRow: {

    flexDirection: 'row',

    alignItems: 'center',

    paddingVertical: 12,

    borderBottomWidth: 1,

    borderBottomColor: '#f0f0f0',

  },


  logTime: {

    width: 70,

    fontSize: 13,

    color: '#757575',

  },


  logText: {

    flex: 1,

    fontSize: 14,

    color: '#424242',

  },

  // processRow: {

  // flexDirection: 'row',

  // alignItems: 'center',

  // paddingVertical: 14,

  // paddingHorizontal: 12,

  // backgroundColor: '#FFFFFF',

  // borderRadius: 12,

  // marginBottom: 10,

  // borderWidth: 1,

  // borderColor: '#E5E7EB',

  // },

  processNumber: {

    width: 32,

    height: 32,

    borderRadius: 16,

    backgroundColor: '#F3F4F6',

    alignItems: 'center',

    justifyContent: 'center',

    marginRight: 10,

  },


  processNumberText: {

    fontSize: 12,

    fontWeight: '700',

    color: '#6B7280',

  },


  processIcon: {

    width: 40,

    height: 40,

    borderRadius: 20,

    backgroundColor: '#F3F4F6',

    alignItems: 'center',

    justifyContent: 'center',

    marginRight: 12,

  },


  processTitle: {

    fontSize: 14,

    fontWeight: '600',

    color: '#111827',

    marginBottom: 3,

  },


  processType: {

    fontSize: 12,

    color: '#6B7280',

  },


  processState: {

    fontSize: 13,

    fontWeight: '700',

    marginLeft: 10,

  },

  processTimeLabel: {

    fontSize: 11,

    color: '#9CA3AF',

    marginTop: 6,

    marginBottom: 2,

  },


  processTime: {

    fontSize: 12,

    color: '#374151',

    fontWeight: '500',

  },


  processInfo: {

    flex: 1,

    justifyContent: 'center',

  },

  processStatusContainer: {

    width: 95,

    alignItems: 'flex-end',

    justifyContent: 'center',

  },

  startBtnDisabled: {

    backgroundColor: '#9e9e9e',

    opacity: 0.7,

  },

  onlineBadge: {
  backgroundColor: '#DCFCE7',
  borderColor: '#86EFAC',
  borderWidth: 1,
  flexDirection: 'row',
  alignItems: 'center',
},

heartbeatDot: {
  width: 8,
  height: 8,
  borderRadius: 4,
  marginRight: 6,
},


});