// import React, { useState, useEffect } from 'react';

// import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert, Switch, } from 'react-native';

// import { SafeAreaView } from 'react-native-safe-area-context';

// import { MaterialCommunityIcons } from '@expo/vector-icons';

// import { router } from 'expo-router';

// import AsyncStorage from '@react-native-async-storage/async-storage';

// import {

//   turnOnMotor,

//   turnOffMotor,

//   getEquipmentManualLogs,

// } from '../../../../../api/inletApi';


// export default function InletPumpScreen() {

//   const [pumpStartTime, setPumpStartTime] = useState<string | null>(null);
//   const [pumpEndTime, setPumpEndTime] = useState<string | null>(null);
//   const [pumpDuration, setPumpDuration] = useState<number | null>(null);
//   const [activityLogs, setActivityLogs] = useState<any[]>([]);
//   const [logsLoading, setLogsLoading] = useState(false);
//   const [logsError, setLogsError] = useState<string | null>(null);
//   const [currentState, setCurrentState] = useState<'ON' | 'OFF' | null>(null);
//   const [isPumpControlEnabled, setIsPumpControlEnabled] = useState(false);




//   const fetchActivityLogs = async () => {
//     try {
//       setLogsLoading(true);
//       setLogsError(null);

//       const stageId = await AsyncStorage.getItem('selectedStageId');
//       const equipmentId = await AsyncStorage.getItem('inletPumpId');

//       if (!stageId || !equipmentId) {
//         console.log('Stage ID or Inlet Pump ID not found');
//         setActivityLogs([]);
//         return;
//       }

//       const response = await getEquipmentManualLogs(
//         Number(equipmentId),
//         Number(stageId)
//       );

//       console.log('Pump Manual Logs:', response);

//       if (response?.success && Array.isArray(response?.data)) {
//         const latestLogs = [...response.data]
//           .sort(
//             (a: any, b: any) =>
//               new Date(b.created_at).getTime() -
//               new Date(a.created_at).getTime()
//           )
//           .slice(0, 5);

//         setActivityLogs(latestLogs);
//       } else {
//         setActivityLogs([]);
//       }

//     } catch (error: any) {
//       console.error('Failed to fetch pump activity logs:', error);
//       setActivityLogs([]);
//       setLogsError('Unable to load activity logs');
//     } finally {
//       setLogsLoading(false);
//     }
//   };



//   useEffect(() => {

//     fetchActivityLogs();

//   }, []);


//   const formatDateTime = (dateString: string) => {

//     if (!dateString) return '--';


//     const date = new Date(dateString);


//     return date.toLocaleString([], {

//       day: '2-digit',

//       month: 'short',

//       hour: '2-digit',

//       minute: '2-digit',

//     });

//   };





//   const handleStartPump = async () => {
//     try {
//       const stageId = await AsyncStorage.getItem('selectedStageId');
//       const pumpId = await AsyncStorage.getItem('inletPumpId');

//       if (!stageId || !pumpId) {
//         Alert.alert('Error', 'Stage ID or Inlet Pump ID not found.');
//         return;
//       }

//       // First API call: Check valve status
//       const response = await turnOnMotor(
//         Number(pumpId),
//         Number(stageId)
//       );

//       console.log(
//         'Motor ON Response:',
//         JSON.stringify(response, null, 2)
//       );

//       // Valve is closed: Ask for confirmation
//       if (response?.confirmation_required) {
//         Alert.alert(
//           'Valve Closed',
//           response.message,
//           [
//             {
//               text: 'Cancel',
//               style: 'cancel',
//             },
//             {
//               text: 'OK',
//               onPress: async () => {
//                 try {
//                   // Second API call: Confirm starting without valve
//                   const confirmResponse = await turnOnMotor(
//                     Number(pumpId),
//                     Number(stageId),
//                     true
//                   );

//                   console.log(
//                     'Confirmed Motor ON Response:',
//                     JSON.stringify(confirmResponse, null, 2)
//                   );

//                   const currentState =
//                     confirmResponse?.data?.current_state;

//                   if (
//                     confirmResponse?.success &&
//                     currentState === 'ON'
//                   ) {
//                     setCurrentState('ON');
//                     setPumpStartTime(
//                       confirmResponse.data.started_at
//                     );

//                     setPumpEndTime(null);
//                     setPumpDuration(null);

//                     await fetchActivityLogs();

//                     Alert.alert(
//                       'Success',
//                       'Pump started successfully.'
//                     );
//                   } else {
//                     Alert.alert(
//                       'Unable to Start',
//                       confirmResponse?.message ||
//                       'Pump could not be started.'
//                     );
//                   }
//                 } catch (error: any) {
//                   console.error(
//                     'Confirmed pump start failed:',
//                     error?.response?.data || error
//                   );

//                   Alert.alert(
//                     'Error',
//                     error?.response?.data?.message ||
//                     'Unable to start the pump.'
//                   );
//                 }
//               },
//             },
//           ]
//         );

//         return;
//       }

//       // Valve is already open and pump starts successfully
//       const currentState = response?.data?.current_state;

//       if (response?.success && currentState === 'ON') {
//         setCurrentState('ON');
//         setPumpStartTime(response.data.started_at);

//         setPumpEndTime(null);
//         setPumpDuration(null);

//         await fetchActivityLogs();

//         Alert.alert(
//           'Success',
//           response.message || 'Pump started successfully.'
//         );
//       } else {
//         Alert.alert(
//           'Unable to Start',
//           response?.message || 'Pump could not be started.'
//         );
//       }

//     } catch (error: any) {
//       console.error(
//         'Failed to start pump:',
//         error?.response?.data || error
//       );

//       Alert.alert(
//         'Error',
//         error?.response?.data?.message ||
//         'Unable to start the pump.'
//       );
//     }
//   };



//   const handleStopPump = async () => {
//     try {
//       const stageId = await AsyncStorage.getItem('selectedStageId');

//       if (!stageId) {
//         console.log('Stage ID not found');
//         return;
//       }

//       const pumpId = await AsyncStorage.getItem('inletPumpId');

//       if (!pumpId) {
//         console.log('Inlet Pump ID not found');
//         return;
//       }

//       const response = await turnOffMotor(
//         Number(pumpId),
//         Number(stageId)
//       );

//       console.log(
//         'Motor OFF Response:',
//         JSON.stringify(response, null, 2)
//       );

//       const currentState = response?.data?.current_state;

//       console.log('Motor Current State:', currentState);

//       if (response?.success && currentState === 'OFF') {

//         // Store current state
//         setCurrentState(currentState);

//         // Hide Start Time
//         setPumpStartTime(null);

//         // Show End Time
//         setPumpEndTime(response.data.ended_at);

//         // Show Running Time
//         setPumpDuration(response.data.duration_seconds);

//         console.log('Pump stopped successfully');

//         await fetchActivityLogs();

//         // Sensor status
//         const sensors = response?.data?.sensors ?? [];

//         const sensor1 = sensors.find(
//           (sensor: any) => sensor.id === 7
//         );

//         const sensor2 = sensors.find(
//           (sensor: any) => sensor.id === 8
//         );

//         await AsyncStorage.setItem(
//           'sensor1Status',
//           sensor1?.current_state || 'OFF'
//         );

//         await AsyncStorage.setItem(
//           'sensor2Status',
//           sensor2?.current_state || 'OFF'
//         );
//       }

//     } catch (error: any) {
//       console.error(
//         'Failed to stop pump:',
//         error?.response?.data || error
//       );
//     }
//   };

//   return (

//     <SafeAreaView style={styles.container}>

//       {/* Header */}

//       <View style={styles.header}>

//         <TouchableOpacity style={styles.backButton} onPress={() => router.navigate('/inlet/wastewater/settings')}>

//           <MaterialCommunityIcons name="arrow-left" size={24} color="#1E3A8A" />

//         </TouchableOpacity>

//         <View style={styles.headerTitleContainer}>

//           <Text style={styles.headerTitle}>Inlet Pump 1</Text>

//           <Text style={styles.headerSubtitle}>Manual Control</Text>

//         </View>

//         <View style={styles.backButton} />

//       </View>

//       <View style={styles.headerBorder} />


//       <ScrollView contentContainerStyle={styles.scrollContent}>


//         {/* Pump Status Card */}

//         <View style={styles.card}>

//           <View style={styles.statusCardContent}>

//             <Image

//               source={require('@/assets/images/inletpump.png')}

//               style={styles.pumpLargeIcon}

//               resizeMode="contain"

//             />

//             <View style={styles.statusTextContainer}>

//               <Text style={styles.statusTitle}>
//                 Pump Status
//               </Text>

//               <View style={styles.statusRow}>

//                 <View
//                   style={[
//                     styles.statusDotGreen,
//                     currentState === 'OFF' && styles.statusDotOff,
//                   ]}
//                 />

//                 <Text
//                   style={[
//                     styles.statusTextGreen,
//                     currentState === 'OFF' && styles.statusTextOff,
//                   ]}
//                 >
//                   {currentState === 'ON' ? 'Running' : 'Ready'}
//                 </Text>

//               </View>

//               <Text style={styles.statusSubtitle}>
//                 PLC connection active
//               </Text>



//             </View>

//             <View
//               style={[
//                 styles.offBadge,
//                 currentState === 'ON' && styles.onBadge,
//               ]}
//             >

//               <Text
//                 style={[
//                   styles.offBadgeText,
//                   currentState === 'ON' && styles.onBadgeText,
//                 ]}
//               >
//                 {currentState === 'ON' ? 'ON' : 'OFF'}
//               </Text>

//             </View>

//           </View>

//         </View>


//         {/* Manual Control Card */}

//         <View style={styles.card}>

//           <Text style={styles.cardTitle}>Manual Control</Text>



//           <View style={styles.actionButtonsContainer}>

//             <TouchableOpacity

//               style={styles.startButton}

//               onPress={handleStartPump}

//             >

//               <MaterialCommunityIcons

//                 name="power"

//                 size={24}

//                 color="#FFFFFF"

//               />

//               <Text style={styles.startButtonText}>START PUMP</Text>

//             </TouchableOpacity>


//             <TouchableOpacity

//               style={styles.stopButton}

//               onPress={handleStopPump}

//             >

//               <MaterialCommunityIcons

//                 name="stop-circle-outline"

//                 size={24}

//                 color="#DC2626"

//               />

//               <Text style={styles.stopButtonText}>STOP PUMP</Text>

//             </TouchableOpacity>

//           </View>

//         </View>


//         {/* Operating Schedule Card */}

//         {/* Start Time */}

//         {pumpStartTime && (

//           <>

//             <View style={styles.scheduleRow}>

//               <View style={styles.scheduleLabelContainer}>

//                 <MaterialCommunityIcons

//                   name="clock-outline"

//                   size={22}

//                   color="#1A5B9C"

//                 />


//                 <Text style={styles.scheduleLabel}>

//                   Start Time

//                 </Text>

//               </View>


//               <View style={styles.timeInputBox}>

//                 <Text style={styles.timeInputText}>

//                   {new Date(pumpStartTime).toLocaleTimeString([], {

//                     hour: '2-digit',

//                     minute: '2-digit',

//                   })}

//                 </Text>

//               </View>

//             </View>

//           </>

//         )}


//         {/* End Time + Running Time */}

//         {pumpEndTime && (

//           <>

//             <View style={styles.scheduleRow}>

//               <View style={styles.scheduleLabelContainer}>

//                 <MaterialCommunityIcons

//                   name="clock-outline"

//                   size={22}

//                   color="#1A5B9C"

//                 />


//                 <Text style={styles.scheduleLabel}>

//                   End Time

//                 </Text>

//               </View>


//               <View style={styles.timeInputBox}>

//                 <Text style={styles.timeInputText}>

//                   {new Date(pumpEndTime).toLocaleTimeString([], {

//                     hour: '2-digit',

//                     minute: '2-digit',

//                   })}

//                 </Text>

//               </View>

//             </View>


//             <View style={styles.divider} />


//             <View style={styles.scheduleRow}>

//               <View style={styles.scheduleLabelContainer}>

//                 <MaterialCommunityIcons

//                   name="clock-outline"

//                   size={22}

//                   color="#1A5B9C"

//                 />


//                 <Text style={styles.scheduleLabel}>

//                   Running Time

//                 </Text>

//               </View>


//               <View style={styles.timeInputBox}>

//                 <Text style={styles.timeInputText}>

//                   {pumpDuration !== null

//                     ? `${Math.floor(pumpDuration / 60)} min ${pumpDuration % 60} sec`

//                     : '--'}

//                 </Text>

//               </View>

//             </View>

//           </>

//         )}


//         {/* Operation Log Card */}
//         {/* Execution Log Card */}
//         <View style={styles.card}>

//           <View style={styles.logHeader}>
//             <Text style={styles.cardTitle}>
//               Execution Log
//             </Text>

//             <TouchableOpacity
//               style={styles.viewAllRow}
//               onPress={fetchActivityLogs}
//             >
//               <MaterialCommunityIcons
//                 name="refresh"
//                 size={18}
//                 color="#0D9488"
//               />

//               <Text style={styles.viewAllText}>Refresh</Text>
//             </TouchableOpacity>
//           </View>

//           {/* Loading */}
//           {logsLoading && (
//             <Text style={styles.emptyLogText}>
//               Loading execution logs...
//             </Text>
//           )}

//           {/* Error */}
//           {!logsLoading && logsError && (
//             <Text style={styles.errorLogText}>
//               {logsError}
//             </Text>
//           )}

//           {/* Empty */}
//           {!logsLoading && !logsError && activityLogs.length === 0 && (
//             <Text style={styles.emptyLogText}>
//               No execution logs found
//             </Text>
//           )}



//           {/* Table */}
//           {!logsLoading && !logsError && activityLogs.length > 0 && (
//             <ScrollView horizontal showsHorizontalScrollIndicator={true}>
//               <View>

//                 {/* Table Header */}
//                 <View style={styles.tableHeader}>
//                   <Text style={styles.tableHeaderText}>Start Time</Text>
//                   <Text style={styles.tableHeaderText}>End Time</Text>
//                   <Text style={styles.tableHeaderText}>Duration</Text>
//                   <Text style={styles.tableHeaderText}>Action</Text>
//                 </View>

//                 {/* Table Rows */}
//                 {activityLogs.map((log: any) => (
//                   <View key={log.id} style={styles.tableRow}>

//                     {/* Start Time */}
//                     <Text style={styles.tableCell}>
//                       {log.started_at
//                         ? new Date(log.started_at).toLocaleTimeString([], {
//                           hour: '2-digit',
//                           minute: '2-digit',
//                         })
//                         : '--'}
//                     </Text>

//                     {/* End Time */}
//                     <Text style={styles.tableCell}>
//                       {log.ended_at
//                         ? new Date(log.ended_at).toLocaleTimeString([], {
//                           hour: '2-digit',
//                           minute: '2-digit',
//                         })
//                         : '--'}
//                     </Text>

//                     {/* Duration */}
//                     <Text style={styles.tableCell}>
//                       {log.duration_seconds !== null &&
//                         log.duration_seconds !== undefined
//                         ? `${Math.floor(log.duration_seconds / 60)} min ${log.duration_seconds % 60} sec`
//                         : '--'}
//                     </Text>

//                     {/* Action Button */}
//                     <View style={styles.tableActionCell}>
//                       <TouchableOpacity
//                         style={styles.setButton}
//                         onPress={() => {
//                           console.log('Selected execution log:', log);
//                           console.log('Selected execution log ID:', log.id);
//                         }}
//                       >
//                         <Text style={styles.setButtonText}>SET</Text>
//                       </TouchableOpacity>
//                     </View>

//                   </View>
//                 ))}

//               </View>
//             </ScrollView>
//           )}


//         </View>


//       </ScrollView>

//     </SafeAreaView>

//   );

// }


// const styles = StyleSheet.create({

//   container: {

//     flex: 1,

//     backgroundColor: '#F8F9FA',

//   },

//   header: {

//     flexDirection: 'row',

//     alignItems: 'center',

//     justifyContent: 'space-between',

//     paddingHorizontal: 16,

//     paddingTop: 16,

//     paddingBottom: 16,

//     backgroundColor: '#FFFFFF',

//   },

//   headerBorder: {

//     height: 1,

//     backgroundColor: '#E5E7EB',

//   },

//   backButton: {

//     width: 40,

//     height: 40,

//     justifyContent: 'center',

//   },

//   headerTitleContainer: {

//     alignItems: 'center',

//   },

//   headerTitle: {

//     fontSize: 18,

//     fontWeight: '700',

//     color: '#1E3A8A',

//   },

//   headerSubtitle: {

//     fontSize: 13,

//     color: '#6B7280',

//     marginTop: 2,

//   },

//   scrollContent: {

//     padding: 16,

//     paddingBottom: 40,

//   },

//   card: {

//     backgroundColor: '#FFFFFF',

//     borderRadius: 12,

//     padding: 16,

//     borderWidth: 1,

//     borderColor: '#F3F4F6',

//     marginBottom: 16,

//     shadowColor: '#000',

//     shadowOffset: {

//       width: 0,

//       height: 2,

//     },

//     shadowOpacity: 0.05,

//     shadowRadius: 3,

//     elevation: 2,

//   },

//   statusCardContent: {

//     flexDirection: 'row',

//     alignItems: 'center',

//   },

//   pumpLargeIcon: {

//     width: 56,

//     height: 56,

//     marginRight: 16,

//   },

//   statusTextContainer: {

//     flex: 1,

//   },

//   statusTitle: {

//     fontSize: 16,

//     fontWeight: '700',

//     color: '#111827',

//   },

//   statusRow: {

//     flexDirection: 'row',

//     alignItems: 'center',

//     marginTop: 4,

//     marginBottom: 2,

//   },

//   statusDotGreen: {

//     width: 8,

//     height: 8,

//     borderRadius: 4,

//     backgroundColor: '#10B981',

//     marginRight: 6,

//   },

//   statusTextGreen: {

//     fontSize: 14,

//     color: '#10B981',

//     fontWeight: '500',

//   },

//   statusSubtitle: {

//     fontSize: 12,

//     color: '#6B7280',

//   },

//   offBadge: {

//     backgroundColor: '#F3F4F6',

//     paddingHorizontal: 12,

//     paddingVertical: 6,

//     borderRadius: 4,

//   },

//   offBadgeText: {

//     fontSize: 14,

//     fontWeight: '600',

//     color: '#4B5563',

//   },
//   statusDotOff: {
//     backgroundColor: '#6B7280',
//   },

//   statusTextOff: {
//     color: '#6B7280',
//   },

//   onBadge: {
//     backgroundColor: '#D1FAE5',
//   },

//   onBadgeText: {
//     color: '#059669',
//   },

//   cardTitle: {

//     fontSize: 16,

//     fontWeight: '700',

//     color: '#111827',

//     marginBottom: 4,

//   },

//   cardSubtitle: {

//     fontSize: 13,

//     color: '#6B7280',

//     marginBottom: 16,

//   },

//   actionButtonsContainer: {

//     flexDirection: 'row',

//     gap: 12,

//     marginTop: 8,

//   },

//   startButton: {

//     flex: 1,

//     backgroundColor: '#0D9488',

//     borderRadius: 8,

//     flexDirection: 'row',

//     alignItems: 'center',

//     justifyContent: 'center',

//     paddingVertical: 14,

//   },

//   startButtonText: {

//     color: '#FFFFFF',

//     fontWeight: '600',

//     fontSize: 14,

//     marginLeft: 6,

//   },

//   stopButton: {

//     flex: 1,

//     backgroundColor: '#FFFFFF',

//     borderWidth: 1,

//     borderColor: '#DC2626',

//     borderRadius: 8,

//     flexDirection: 'row',

//     alignItems: 'center',

//     justifyContent: 'center',

//     paddingVertical: 14,

//   },

//   stopButtonText: {

//     color: '#DC2626',

//     fontWeight: '600',

//     fontSize: 14,

//     marginLeft: 6,

//   },

//   scheduleRow: {

//     flexDirection: 'row',

//     alignItems: 'center',

//     justifyContent: 'space-between',

//     paddingVertical: 8,

//   },

//   scheduleLabelContainer: {

//     flexDirection: 'row',

//     alignItems: 'center',

//   },

//   scheduleLabel: {

//     fontSize: 15,

//     fontWeight: '600',

//     color: '#111827',

//     marginLeft: 12,

//   },

//   timeInputBox: {

//     borderWidth: 1,

//     borderColor: '#E5E7EB',

//     borderRadius: 6,

//     paddingHorizontal: 16,

//     paddingVertical: 8,

//     minWidth: 100,

//     alignItems: 'center',

//   },

//   timeInputText: {

//     fontSize: 14,

//     color: '#4B5563',

//     fontWeight: '500',

//   },

//   divider: {

//     height: 1,

//     backgroundColor: '#F3F4F6',

//     marginVertical: 4,

//   },

//   saveButton: {

//     backgroundColor: '#0D9488',

//     borderRadius: 8,

//     alignItems: 'center',

//     justifyContent: 'center',

//     paddingVertical: 14,

//     marginTop: 16,

//   },

//   saveButtonText: {

//     color: '#FFFFFF',

//     fontWeight: '600',

//     fontSize: 14,

//   },

//   logHeader: {

//     flexDirection: 'row',

//     justifyContent: 'space-between',

//     alignItems: 'center',

//     marginBottom: 16,

//   },

//   viewAllRow: {

//     flexDirection: 'row',

//     alignItems: 'center',

//   },

//   viewAllText: {

//     fontSize: 13,

//     color: '#0D9488',

//     fontWeight: '500',

//   },

//   logRow: {

//     flexDirection: 'row',

//     justifyContent: 'space-between',

//     alignItems: 'center',

//     paddingVertical: 10,

//   },

//   logTime: {

//     fontSize: 14,

//     color: '#4B5563',

//   },

//   logStatusContainer: {

//     flexDirection: 'row',

//     alignItems: 'center',

//   },

//   logStatusText: {
//     fontSize: 14,
//     color: '#4B5563',
//     marginRight: 8,
//   },

//   logStatusDot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,

//   },

//   logDivider: {
//     height: 1,
//     backgroundColor: '#F3F4F6',
//     marginVertical: 4,

//   },

//   emptyLogContainer: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 20,

//   },


//   emptyLogText: {
//     fontSize: 13,
//     color: '#6B7280',
//     marginTop: 6,

//   },


//   errorLogText: {
//     fontSize: 13,
//     color: '#DC2626',
//     textAlign: 'center',

//   },


//   logStage: {
//     fontSize: 11,
//     color: '#9CA3AF',
//     marginTop: 3,

//   },


//   logDuration: {
//     fontSize: 11,
//     color: '#6B7280',
//     marginTop: -4,
//     marginBottom: 6,
//   },

//   tableHeader: {
//     flexDirection: 'row',
//     backgroundColor: '#F3F4F6',
//     paddingVertical: 12,
//     borderRadius: 6,
//   },

//   tableHeaderText: {
//     width: 105,
//     fontSize: 12,
//     fontWeight: '700',
//     color: '#374151',
//     textAlign: 'center',
//   },

//   tableRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: '#E5E7EB',
//   },

//   tableCell: {
//     width: 105,
//     fontSize: 12,
//     color: '#4B5563',
//     textAlign: 'center',
//   },

//   tableActionCell: {
//     width: 105,
//     alignItems: 'center',
//   },

//   setButton: {
//     backgroundColor: '#0D9488',
//     paddingHorizontal: 16,
//     paddingVertical: 7,
//     borderRadius: 5,
//   },

//   setButtonText: {
//     color: '#FFFFFF',
//     fontSize: 12,
//     fontWeight: '700',
//   },

//   valveConfirmation: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#F9FAFB',
//     borderWidth: 1,
//     borderColor: '#E5E7EB',
//     borderRadius: 8,
//     padding: 12,
//     marginTop: 12,
//     marginBottom: 12,
//   },

//   valveConfirmationTitle: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#111827',
//   },

//   valveConfirmationSubtitle: {
//     fontSize: 12,
//     color: '#6B7280',
//     marginTop: 4,
//     marginRight: 8,
//   },

// });


import React, { useState, useEffect } from 'react';

import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert, Switch, } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import { router } from 'expo-router';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {

  turnOnMotor,

  turnOffMotor,

  getEquipmentManualLogs,

} from '../../../../../api/inletApi';


export default function InletPumpScreen() {

  const [pumpStartTime, setPumpStartTime] = useState<string | null>(null);
  const [pumpEndTime, setPumpEndTime] = useState<string | null>(null);
  const [pumpDuration, setPumpDuration] = useState<number | null>(null);
  const [activityLogs, setActivityLogs] = useState<any[]>([]);
  const [logsLoading, setLogsLoading] = useState(false);
  const [logsError, setLogsError] = useState<string | null>(null);
  const [currentState, setCurrentState] = useState<'ON' | 'OFF' | null>(null);
  const [isPumpControlEnabled, setIsPumpControlEnabled] = useState(false);




  const fetchActivityLogs = async () => {
    try {
      setLogsLoading(true);
      setLogsError(null);

      const stageId = await AsyncStorage.getItem('selectedStageId');
      const equipmentId = await AsyncStorage.getItem('inletPumpId');

      if (!stageId || !equipmentId) {
        console.log('Stage ID or Inlet Pump ID not found');
        setActivityLogs([]);
        return;
      }

      const response = await getEquipmentManualLogs(
        Number(equipmentId),
        Number(stageId)
      );

      console.log('Pump Manual Logs:', response);

      if (response?.success && Array.isArray(response?.data)) {
        const latestLogs = [...response.data]
          .sort(
            (a: any, b: any) =>
              new Date(b.created_at).getTime() -
              new Date(a.created_at).getTime()
          )
          .slice(0, 5);

        setActivityLogs(latestLogs);
      } else {
        setActivityLogs([]);
      }

    } catch (error: any) {
      console.error('Failed to fetch pump activity logs:', error);
      setActivityLogs([]);
      setLogsError('Unable to load activity logs');
    } finally {
      setLogsLoading(false);
    }
  };



  useEffect(() => {

    fetchActivityLogs();

  }, []);


  const formatDateTime = (dateString: string) => {

    if (!dateString) return '--';


    const date = new Date(dateString);


    return date.toLocaleString([], {

      day: '2-digit',

      month: 'short',

      hour: '2-digit',

      minute: '2-digit',

    });

  };





  const handleStartPump = async () => {
    try {
      const stageId = await AsyncStorage.getItem('selectedStageId');
      const pumpId = await AsyncStorage.getItem('inletPumpId');

      if (!stageId || !pumpId) {
        Alert.alert('Error', 'Stage ID or Inlet Pump ID not found.');
        return;
      }

      // First API call: Check valve status
      const response = await turnOnMotor(
        Number(pumpId),
        Number(stageId)
      );

      console.log(
        'Motor ON Response:',
        JSON.stringify(response, null, 2)
      );

      // Valve is closed: Ask for confirmation
      if (response?.confirmation_required) {
        Alert.alert(
          'Valve Closed',
          response.message,
          [
            {
              text: 'Cancel',
              style: 'cancel',
            },
            {
              text: 'OK',
              onPress: async () => {
                try {
                  // Second API call: Confirm starting without valve
                  const confirmResponse = await turnOnMotor(
                    Number(pumpId),
                    Number(stageId),
                    true
                  );

                  console.log(
                    'Confirmed Motor ON Response:',
                    JSON.stringify(confirmResponse, null, 2)
                  );

                  const currentState =
                    confirmResponse?.data?.current_state;

                  if (
                    confirmResponse?.success &&
                    currentState === 'ON'
                  ) {
                    setCurrentState('ON');
                    setPumpStartTime(
                      confirmResponse.data.started_at
                    );

                    setPumpEndTime(null);
                    setPumpDuration(null);

                    await fetchActivityLogs();

                    Alert.alert(
                      'Success',
                      'Pump started successfully.'
                    );
                  } else {
                    Alert.alert(
                      'Unable to Start',
                      confirmResponse?.message ||
                      'Pump could not be started.'
                    );
                  }
                } catch (error: any) {
                  console.error(
                    'Confirmed pump start failed:',
                    error?.response?.data || error
                  );

                  Alert.alert(
                    'Error',
                    error?.response?.data?.message ||
                    'Unable to start the pump.'
                  );
                }
              },
            },
          ]
        );

        return;
      }

      // Valve is already open and pump starts successfully
      const currentState = response?.data?.current_state;

      if (response?.success && currentState === 'ON') {
        setCurrentState('ON');
        setPumpStartTime(response.data.started_at);

        setPumpEndTime(null);
        setPumpDuration(null);

        await fetchActivityLogs();

        Alert.alert(
          'Success',
          response.message || 'Pump started successfully.'
        );
      } else {
        Alert.alert(
          'Unable to Start',
          response?.message || 'Pump could not be started.'
        );
      }

    } catch (error: any) {
      console.error(
        'Failed to start pump:',
        error?.response?.data || error
      );

      Alert.alert(
        'Error',
        error?.response?.data?.message ||
        'Unable to start the pump.'
      );
    }
  };



  const handleStopPump = async () => {
    try {
      const stageId = await AsyncStorage.getItem('selectedStageId');

      if (!stageId) {
        console.log('Stage ID not found');
        return;
      }

      const pumpId = await AsyncStorage.getItem('inletPumpId');

      if (!pumpId) {
        console.log('Inlet Pump ID not found');
        return;
      }

      const response = await turnOffMotor(
        Number(pumpId),
        Number(stageId)
      );

      console.log(
        'Motor OFF Response:',
        JSON.stringify(response, null, 2)
      );

      const currentState = response?.data?.current_state;

      console.log('Motor Current State:', currentState);

      if (response?.success && currentState === 'OFF') {

        // Store current state
        setCurrentState(currentState);

        // Hide Start Time
        setPumpStartTime(null);

        // Show End Time
        setPumpEndTime(response.data.ended_at);

        // Show Running Time
        setPumpDuration(response.data.duration_seconds);

        console.log('Pump stopped successfully');

        await fetchActivityLogs();

        // Sensor status
        const sensors = response?.data?.sensors ?? [];

        const sensor1 = sensors.find(
          (sensor: any) => sensor.id === 7
        );

        const sensor2 = sensors.find(
          (sensor: any) => sensor.id === 8
        );

        await AsyncStorage.setItem(
          'sensor1Status',
          sensor1?.current_state || 'OFF'
        );

        await AsyncStorage.setItem(
          'sensor2Status',
          sensor2?.current_state || 'OFF'
        );
      }

    } catch (error: any) {
      console.error(
        'Failed to stop pump:',
        error?.response?.data || error
      );
    }
  };

  return (

    <SafeAreaView style={styles.container}>

      {/* Header */}

      <View style={styles.header}>

        <TouchableOpacity style={styles.backButton} onPress={() => router.navigate('/inlet/wastewater/settings')}>

          <MaterialCommunityIcons name="arrow-left" size={24} color="#1E3A8A" />

        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>

          <Text style={styles.headerTitle}>Inlet Pump 1</Text>

          <Text style={styles.headerSubtitle}>Manual Control</Text>

        </View>

        <View style={styles.backButton} />

      </View>

      <View style={styles.headerBorder} />


      <ScrollView contentContainerStyle={styles.scrollContent}>


        {/* Pump Status Card */}

        <View style={styles.card}>

          <View style={styles.statusCardContent}>

            <Image

              source={require('@/assets/images/inletpump.png')}

              style={styles.pumpLargeIcon}

              resizeMode="contain"

            />

            <View style={styles.statusTextContainer}>

              <Text style={styles.statusTitle}>
                Pump Status
              </Text>

              <View style={styles.statusRow}>

                <View
                  style={[
                    styles.statusDotGreen,
                    currentState === 'OFF' && styles.statusDotOff,
                  ]}
                />

                <Text
                  style={[
                    styles.statusTextGreen,
                    currentState === 'OFF' && styles.statusTextOff,
                  ]}
                >
                  {currentState === 'ON' ? 'Running' : 'Ready'}
                </Text>

              </View>

              <Text style={styles.statusSubtitle}>
                PLC connection active
              </Text>



            </View>

            <View
              style={[
                styles.offBadge,
                currentState === 'ON' && styles.onBadge,
              ]}
            >

              <Text
                style={[
                  styles.offBadgeText,
                  currentState === 'ON' && styles.onBadgeText,
                ]}
              >
                {currentState === 'ON' ? 'ON' : 'OFF'}
              </Text>

            </View>

          </View>

        </View>


        {/* Manual Control Card */}


        {/* Manual Control Card */}

        <View style={styles.card}>

          <Text style={styles.cardTitle}>Manual Control</Text>

          {/* Enable / Disable Switch */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginVertical: 4,
            }}
          >
            <Text style={{ fontSize: 15, fontWeight: '600', color: '#111827' }}>
              Enable Pump Control
            </Text>

            <Switch
              value={isPumpControlEnabled}
              onValueChange={setIsPumpControlEnabled}
              trackColor={{ false: '#D1D5DB', true: '#0D9488' }}
              thumbColor="#FFFFFF"
            />
          </View>

          {/* Start and Stop Pump Buttons */}
          <View
            style={[
              styles.actionButtonsContainer,
              !isPumpControlEnabled && { opacity: 0.4 },
            ]}
          >

            <TouchableOpacity
              style={styles.startButton}
              onPress={handleStartPump}
              disabled={!isPumpControlEnabled}
            >
              <MaterialCommunityIcons
                name="power"
                size={24}
                color="#FFFFFF"
              />

              <Text style={styles.startButtonText}>START PUMP</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.stopButton}
              onPress={handleStopPump}
              disabled={!isPumpControlEnabled}
            >
              <MaterialCommunityIcons
                name="stop-circle-outline"
                size={24}
                color="#DC2626"
              />

              <Text style={styles.stopButtonText}>STOP PUMP</Text>
            </TouchableOpacity>

          </View>

        </View>



        {/* Operating Schedule Card */}

        {/* Start Time */}

        {pumpStartTime && (

          <>

            <View style={styles.scheduleRow}>

              <View style={styles.scheduleLabelContainer}>

                <MaterialCommunityIcons

                  name="clock-outline"

                  size={22}

                  color="#1A5B9C"

                />


                <Text style={styles.scheduleLabel}>

                  Start Time

                </Text>

              </View>


              <View style={styles.timeInputBox}>

                <Text style={styles.timeInputText}>

                  {new Date(pumpStartTime).toLocaleTimeString([], {

                    hour: '2-digit',

                    minute: '2-digit',

                  })}

                </Text>

              </View>

            </View>

          </>

        )}


        {/* End Time + Running Time */}

        {pumpEndTime && (

          <>

            <View style={styles.scheduleRow}>

              <View style={styles.scheduleLabelContainer}>

                <MaterialCommunityIcons

                  name="clock-outline"

                  size={22}

                  color="#1A5B9C"

                />


                <Text style={styles.scheduleLabel}>

                  End Time

                </Text>

              </View>


              <View style={styles.timeInputBox}>

                <Text style={styles.timeInputText}>

                  {new Date(pumpEndTime).toLocaleTimeString([], {

                    hour: '2-digit',

                    minute: '2-digit',

                  })}

                </Text>

              </View>

            </View>


            <View style={styles.divider} />


            <View style={styles.scheduleRow}>

              <View style={styles.scheduleLabelContainer}>

                <MaterialCommunityIcons

                  name="clock-outline"

                  size={22}

                  color="#1A5B9C"

                />


                <Text style={styles.scheduleLabel}>

                  Running Time

                </Text>

              </View>


              <View style={styles.timeInputBox}>

                <Text style={styles.timeInputText}>

                  {pumpDuration !== null

                    ? `${Math.floor(pumpDuration / 60)} min ${pumpDuration % 60} sec`

                    : '--'}

                </Text>

              </View>

            </View>

          </>

        )}


        {/* Operation Log Card */}
        {/* Execution Log Card */}
        <View style={styles.card}>

          <View style={styles.logHeader}>
            <Text style={styles.cardTitle}>
              Execution Log
            </Text>

            <TouchableOpacity
              style={styles.viewAllRow}
              onPress={fetchActivityLogs}
            >
              <MaterialCommunityIcons
                name="refresh"
                size={18}
                color="#0D9488"
              />

              <Text style={styles.viewAllText}>Refresh</Text>
            </TouchableOpacity>
          </View>

          {/* Loading */}
          {logsLoading && (
            <Text style={styles.emptyLogText}>
              Loading execution logs...
            </Text>
          )}

          {/* Error */}
          {!logsLoading && logsError && (
            <Text style={styles.errorLogText}>
              {logsError}
            </Text>
          )}

          {/* Empty */}
          {!logsLoading && !logsError && activityLogs.length === 0 && (
            <Text style={styles.emptyLogText}>
              No execution logs found
            </Text>
          )}



          {/* Table */}
          {!logsLoading && !logsError && activityLogs.length > 0 && (
            <ScrollView horizontal showsHorizontalScrollIndicator={true}>
              <View>

                {/* Table Header */}
                <View style={styles.tableHeader}>
                  <Text style={styles.tableHeaderText}>Start Time</Text>
                  <Text style={styles.tableHeaderText}>End Time</Text>
                  <Text style={styles.tableHeaderText}>Duration</Text>
                  <Text style={styles.tableHeaderText}>Action</Text>
                </View>

                {/* Table Rows */}
                {activityLogs.map((log: any) => (
                  <View key={log.id} style={styles.tableRow}>

                    {/* Start Time */}
                    <Text style={styles.tableCell}>
                      {log.started_at
                        ? new Date(log.started_at).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                        : '--'}
                    </Text>

                    {/* End Time */}
                    <Text style={styles.tableCell}>
                      {log.ended_at
                        ? new Date(log.ended_at).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                        : '--'}
                    </Text>

                    {/* Duration */}
                    <Text style={styles.tableCell}>
                      {log.duration_seconds !== null &&
                        log.duration_seconds !== undefined
                        ? `${Math.floor(log.duration_seconds / 60)} min ${log.duration_seconds % 60} sec`
                        : '--'}
                    </Text>

                    {/* Action Button */}
                    <View style={styles.tableActionCell}>
                      <TouchableOpacity
                        style={styles.setButton}
                        onPress={() => {
                          console.log('Selected execution log:', log);
                          console.log('Selected execution log ID:', log.id);
                        }}
                      >
                        <Text style={styles.setButtonText}>SET</Text>
                      </TouchableOpacity>
                    </View>

                  </View>
                ))}

              </View>
            </ScrollView>
          )}


        </View>


      </ScrollView>

    </SafeAreaView>

  );

}


const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: '#F8F9FA',

  },

  header: {

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-between',

    paddingHorizontal: 16,

    paddingTop: 16,

    paddingBottom: 16,

    backgroundColor: '#FFFFFF',

  },

  headerBorder: {

    height: 1,

    backgroundColor: '#E5E7EB',

  },

  backButton: {

    width: 40,

    height: 40,

    justifyContent: 'center',

  },

  headerTitleContainer: {

    alignItems: 'center',

  },

  headerTitle: {

    fontSize: 18,

    fontWeight: '700',

    color: '#1E3A8A',

  },

  headerSubtitle: {

    fontSize: 13,

    color: '#6B7280',

    marginTop: 2,

  },

  scrollContent: {

    padding: 16,

    paddingBottom: 40,

  },

  card: {

    backgroundColor: '#FFFFFF',

    borderRadius: 12,

    padding: 16,

    borderWidth: 1,

    borderColor: '#F3F4F6',

    marginBottom: 16,

    shadowColor: '#000',

    shadowOffset: {

      width: 0,

      height: 2,

    },

    shadowOpacity: 0.05,

    shadowRadius: 3,

    elevation: 2,

  },

  statusCardContent: {

    flexDirection: 'row',

    alignItems: 'center',

  },

  pumpLargeIcon: {

    width: 56,

    height: 56,

    marginRight: 16,

  },

  statusTextContainer: {

    flex: 1,

  },

  statusTitle: {

    fontSize: 16,

    fontWeight: '700',

    color: '#111827',

  },

  statusRow: {

    flexDirection: 'row',

    alignItems: 'center',

    marginTop: 4,

    marginBottom: 2,

  },

  statusDotGreen: {

    width: 8,

    height: 8,

    borderRadius: 4,

    backgroundColor: '#10B981',

    marginRight: 6,

  },

  statusTextGreen: {

    fontSize: 14,

    color: '#10B981',

    fontWeight: '500',

  },

  statusSubtitle: {

    fontSize: 12,

    color: '#6B7280',

  },

  offBadge: {

    backgroundColor: '#F3F4F6',

    paddingHorizontal: 12,

    paddingVertical: 6,

    borderRadius: 4,

  },

  offBadgeText: {

    fontSize: 14,

    fontWeight: '600',

    color: '#4B5563',

  },
  statusDotOff: {
    backgroundColor: '#6B7280',
  },

  statusTextOff: {
    color: '#6B7280',
  },

  onBadge: {
    backgroundColor: '#D1FAE5',
  },

  onBadgeText: {
    color: '#059669',
  },

  cardTitle: {

    fontSize: 16,

    fontWeight: '700',

    color: '#111827',

    marginBottom: 4,

  },

  cardSubtitle: {

    fontSize: 13,

    color: '#6B7280',

    marginBottom: 16,

  },

  actionButtonsContainer: {

    flexDirection: 'row',

    gap: 12,

    marginTop: 8,

  },

  startButton: {

    flex: 1,

    backgroundColor: '#0D9488',

    borderRadius: 8,

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'center',

    paddingVertical: 14,

  },

  startButtonText: {

    color: '#FFFFFF',

    fontWeight: '600',

    fontSize: 14,

    marginLeft: 6,

  },

  stopButton: {

    flex: 1,

    backgroundColor: '#FFFFFF',

    borderWidth: 1,

    borderColor: '#DC2626',

    borderRadius: 8,

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'center',

    paddingVertical: 14,

  },

  stopButtonText: {

    color: '#DC2626',

    fontWeight: '600',

    fontSize: 14,

    marginLeft: 6,

  },

  scheduleRow: {

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-between',

    paddingVertical: 8,

  },

  scheduleLabelContainer: {

    flexDirection: 'row',

    alignItems: 'center',

  },

  scheduleLabel: {

    fontSize: 15,

    fontWeight: '600',

    color: '#111827',

    marginLeft: 12,

  },

  timeInputBox: {

    borderWidth: 1,

    borderColor: '#E5E7EB',

    borderRadius: 6,

    paddingHorizontal: 16,

    paddingVertical: 8,

    minWidth: 100,

    alignItems: 'center',

  },

  timeInputText: {

    fontSize: 14,

    color: '#4B5563',

    fontWeight: '500',

  },

  divider: {

    height: 1,

    backgroundColor: '#F3F4F6',

    marginVertical: 4,

  },

  saveButton: {

    backgroundColor: '#0D9488',

    borderRadius: 8,

    alignItems: 'center',

    justifyContent: 'center',

    paddingVertical: 14,

    marginTop: 16,

  },

  saveButtonText: {

    color: '#FFFFFF',

    fontWeight: '600',

    fontSize: 14,

  },

  logHeader: {

    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',

    marginBottom: 16,

  },

  viewAllRow: {

    flexDirection: 'row',

    alignItems: 'center',

  },

  viewAllText: {

    fontSize: 13,

    color: '#0D9488',

    fontWeight: '500',

  },

  logRow: {

    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',

    paddingVertical: 10,

  },

  logTime: {

    fontSize: 14,

    color: '#4B5563',

  },

  logStatusContainer: {

    flexDirection: 'row',

    alignItems: 'center',

  },

  logStatusText: {
    fontSize: 14,
    color: '#4B5563',
    marginRight: 8,
  },

  logStatusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,

  },

  logDivider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 4,

  },

  emptyLogContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,

  },


  emptyLogText: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 6,

  },


  errorLogText: {
    fontSize: 13,
    color: '#DC2626',
    textAlign: 'center',

  },


  logStage: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 3,

  },


  logDuration: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: -4,
    marginBottom: 6,
  },

  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    paddingVertical: 12,
    borderRadius: 6,
  },

  tableHeaderText: {
    width: 105,
    fontSize: 12,
    fontWeight: '700',
    color: '#374151',
    textAlign: 'center',
  },

  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },

  tableCell: {
    width: 105,
    fontSize: 12,
    color: '#4B5563',
    textAlign: 'center',
  },

  tableActionCell: {
    width: 105,
    alignItems: 'center',
  },

  setButton: {
    backgroundColor: '#0D9488',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 5,
  },

  setButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },

  valveConfirmation: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
    marginBottom: 12,
  },

  valveConfirmationTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },

  valveConfirmationSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    marginRight: 8,
  },

});
