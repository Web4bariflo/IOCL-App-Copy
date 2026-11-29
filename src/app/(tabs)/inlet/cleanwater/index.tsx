
// import React, { useCallback, useState } from 'react';

// import {

//   View,

//   Text,

//   StyleSheet,

//   ScrollView,

//   TouchableOpacity,

//   StatusBar,

// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';

// import {

//   Ionicons,

//   MaterialCommunityIcons,

// } from '@expo/vector-icons';


// import { router } from 'expo-router';

// import AsyncStorage from '@react-native-async-storage/async-storage';

// import { useFocusEffect } from '@react-navigation/native';


// import {

//   getStageStatus,

//   startTreatmentStage,

//   stopTreatmentStage,

//   getStageProcessLogs,

// } from '@/api/inletApi';


// export default function CleanWaterScreen() {

//   // ============================================

//   // UI Toggle States

//   // ============================================


//   const [solenoidActive, setSolenoidActive] =

//     useState(false);


//   const [inletPumpActive, setInletPumpActive] =

//     useState(false);


//   const [contactorActive, setContactorActive] =

//     useState(false);


//   // ============================================

//   // System Running State

//   // ============================================


//   const [isSystemRunning, setIsSystemRunning] =

//     useState(false);


//   // ============================================

//   // API Data

//   // ============================================


//   const [stageData, setStageData] =

//     useState<any>(null);


//   const [processLogs, setProcessLogs] =

//     useState<any[]>([]);


//   // ============================================

//   // Automatic Process

//   // ============================================


//   const automaticProcesses =

//     stageData?.processes || [];


//   // ============================================

//   // Fetch Stage Status

//   // ============================================


//   const fetchStageStatus = useCallback(async () => {

//     try {

//       const stageId =

//         await AsyncStorage.getItem(

//           'cleanWaterStageId'

//         );


//       console.log('================================');

//       console.log(

//         'Stored Clean Water Stage ID:',

//         stageId

//       );

//       console.log('================================');


//       if (!stageId) {

//         console.log(

//           '❌ Clean Water Stage ID not found'

//         );

//         return;

//       }


//       const numericStageId = Number(stageId);


//       if (isNaN(numericStageId)) {

//         console.log(

//           '❌ Invalid Stage ID:',

//           stageId

//         );

//         return;

//       }


//       console.log(

//         'Calling Stage Status API:',

//         numericStageId

//       );


//       const response =

//         await getStageStatus(

//           numericStageId

//         );


//       console.log(

//         'Clean Water Stage Status:',

//         JSON.stringify(

//           response,

//           null,

//           2

//         )

//       );


//       if (

//         response?.success &&

//         response?.data

//       ) {

//         setStageData(

//           response.data

//         );


//         const stageStatus =

//           String(

//             response.data?.status || ''

//           ).toUpperCase();


//         console.log(

//           'Current Clean Water Stage Status:',

//           stageStatus

//         );


//         // Update START button

//         if (

//           stageStatus === 'RUNNING'

//         ) {

//           setIsSystemRunning(true);

//         } else if (

//           stageStatus === 'COMPLETED' ||

//           stageStatus === 'STOPPED'

//         ) {

//           setIsSystemRunning(false);

//         }


//         console.log(

//           'Equipment:',

//           JSON.stringify(

//             response.data?.equipment,

//             null,

//             2

//           )

//         );

//       } else {

//         console.log(

//           '❌ Stage status response invalid'

//         );

//       }

//     } catch (error: any) {

//       console.log(

//         '❌ Clean Water Stage Status Error:',

//         error.response?.data ||

//         error.message

//       );

//     }

//   }, []);


//   // ============================================

//   // Fetch Process Logs

//   // ============================================


//   const fetchStageProcessLogs =

//     useCallback(async () => {

//       try {

//         const stageId =

//           await AsyncStorage.getItem(

//             'cleanWaterStageId'

//           );


//         console.log(

//           'Clean Water Process Logs Stage ID:',

//           stageId

//         );


//         if (!stageId) {

//           console.log(

//             '❌ Stage ID not found'

//           );

//           return;

//         }


//         const numericStageId =

//           Number(stageId);


//         if (isNaN(numericStageId)) {

//           console.log(

//             '❌ Invalid Stage ID:',

//             stageId

//           );

//           return;

//         }


//         const response =

//           await getStageProcessLogs(

//             numericStageId

//           );


//         console.log(

//           'Clean Water Process Logs:',

//           JSON.stringify(

//             response,

//             null,

//             2

//           )

//         );


//         if (

//           response?.success &&

//           Array.isArray(response?.data)

//         ) {

//           setProcessLogs(

//             response.data

//           );

//         } else {

//           setProcessLogs([]);

//         }

//       } catch (error: any) {

//         console.log(

//           '❌ Process Logs Error:',

//           error.response?.data ||

//           error.message

//         );

//       }

//     }, []);


//   // ============================================

//   // START SYSTEM

//   // ============================================


//   const handleStartSystem =

//     async () => {

//       try {

//         // Prevent multiple clicks

//         if (isSystemRunning) {

//           return;

//         }


//         const stageId =

//           await AsyncStorage.getItem(

//             'cleanWaterStageId'

//           );


//         console.log('================================');

//         console.log(

//           'Start Clean Water - Stage ID:',

//           stageId

//         );

//         console.log('================================');


//         if (!stageId) {

//           console.log(

//             '❌ Stage ID not found'

//           );

//           return;

//         }


//         const numericStageId =

//           Number(stageId);


//         if (isNaN(numericStageId)) {

//           console.log(

//             '❌ Invalid Stage ID'

//           );

//           return;

//         }


//         console.log(

//           '🚀 Starting Clean Water Treatment Stage:',

//           numericStageId

//         );


//         const response =

//           await startTreatmentStage(

//             numericStageId

//           );


//         console.log(

//           '✅ Start System Response:',

//           JSON.stringify(

//             response,

//             null,

//             2

//           )

//         );


//         if (response?.success) {

//           const status =

//             String(

//               response.data?.status ||

//               ''

//             ).toUpperCase();


//           console.log(

//             'Stage Status After Start:',

//             status

//           );


//           if (

//             status === 'RUNNING'

//           ) {

//             setIsSystemRunning(true);

//           }


//           /*

//           * Do not immediately use the status API

//           * here because the background process may

//           * take some time to update the status.

//           *

//           * The polling below will update it.

//           */


//           await fetchStageProcessLogs();

//         }

//       } catch (error: any) {

//         console.log(

//           '❌ Start System Error:',

//           error.response?.data ||

//           error.message

//         );

//       }

//     };


//   // ============================================
//   // STOP SYSTEM
//   // ============================================


//   const handleStopSystem =

//     async () => {

//       try {

//         const stageId =

//           await AsyncStorage.getItem(

//             'cleanWaterStageId'

//           );


//         if (!stageId) {

//           console.log(

//             '❌ Stage ID not found'

//           );

//           return;

//         }


//         const numericStageId =

//           Number(stageId);


//         if (isNaN(numericStageId)) {

//           console.log(

//             '❌ Invalid Stage ID'

//           );

//           return;

//         }


//         console.log(

//           '🛑 Stopping Clean Water Stage:',

//           numericStageId

//         );


//         const response =

//           await stopTreatmentStage(

//             numericStageId

//           );


//         console.log(

//           'Stop Stage API Response:',

//           JSON.stringify(

//             response,

//             null,

//             2

//           )

//         );


//         if (response?.success) {

//           console.log(

//             '✅ Treatment stage stopped successfully'

//           );


//           // Enable START button

//           setIsSystemRunning(false);


//           // Refresh data

//           await fetchStageStatus();

//           await fetchStageProcessLogs();

//         } else {

//           console.log(

//             '❌ Stop failed:',

//             response?.message

//           );

//         }

//       } catch (error: any) {

//         console.log(

//           '❌ Stop System Error:',

//           error.response?.data ||

//           error.message

//         );

//       }

//     };


//   // ============================================
//   // Format Time
//   // ============================================


//   const formatTime = (

//     timestamp?: string

//   ) => {

//     if (!timestamp) {

//       return '--';

//     }


//     const date =

//       new Date(timestamp);


//     return date.toLocaleTimeString(

//       'en-US',

//       {

//         hour: '2-digit',

//         minute: '2-digit',

//         second: '2-digit',

//         hour12: true,

//       }

//     );

//   };


//   const formatOnlyTime = (time?: string) => {

//     if (!time) {

//       return '--';

//     }


//     const [hours, minutes, seconds] = time.split(':');


//     const date = new Date();

//     date.setHours(

//       Number(hours),

//       Number(minutes),

//       Number(seconds || 0)

//     );


//     return date.toLocaleTimeString('en-US', {

//       hour: '2-digit',

//       minute: '2-digit',

//       second: '2-digit',

//       hour12: true,

//     });

//   };


//   // ============================================
//   // Polling
//   // ============================================


//   useFocusEffect(

//     useCallback(() => {

//       fetchStageStatus();

//       fetchStageProcessLogs();


//       const interval =

//         setInterval(() => {

//           fetchStageStatus();

//           fetchStageProcessLogs();

//         }, 3000);


//       return () => {

//         clearInterval(interval);

//       };

//     }, [

//       fetchStageStatus,

//       fetchStageProcessLogs,

//     ])

//   );


//   // ============================================
//   // Equipment Data
//   // ============================================


//   const equipment =

//     stageData?.equipment || [];


//   // Solenoid Valves

//   const valves =

//     equipment.filter(

//       (item: any) =>

//         item.equipment_type ===

//         'Solenoid Valves'

//     );


//   // Inlet Pump

//   const inletPump =

//     equipment.find(

//       (item: any) =>

//         item.equipment_type ===

//         'Inlet Pump 1'

//     );


//   // Contactor Sensors

//   const contactorSensors =

//     equipment.filter(

//       (item: any) =>

//         item.equipment_type ===

//         'Contactor Sensors'

//     );


//   // ============================================
//   // Toggle Component
//   // ============================================


//   const Toggle = ({

//     active,

//     onPress,

//   }: {

//     active: boolean;

//     onPress: () => void;

//   }) => (

//     <TouchableOpacity

//       style={[

//         styles.toggleContainer,

//         active

//           ? styles.toggleActive

//           : styles.toggleInactive,

//       ]}

//       onPress={onPress}

//       activeOpacity={0.8}

//     >

//       <View

//         style={[

//           styles.toggleSide,

//           active &&

//           styles.toggleSideActive,

//         ]}

//       >

//         <Text

//           style={[

//             styles.toggleText,

//             active &&

//             styles.toggleTextActive,

//           ]}

//         >

//           ACTIVE

//         </Text>

//       </View>


//       <View

//         style={[

//           styles.toggleSide,

//           !active &&

//           styles.toggleSideActive,

//         ]}

//       >

//         <Text

//           style={[

//             styles.toggleText,

//             !active &&

//             styles.toggleTextActive,

//           ]}

//         >

//           DEACTIVE

//         </Text>

//       </View>

//     </TouchableOpacity>

//   );


//   // ============================================
//   // UI
//   // ============================================


//   return (

//     <SafeAreaView

//       style={styles.container}

//     >

//       <StatusBar

//         barStyle="dark-content"

//         backgroundColor="#fff"

//       />


// {/* ==========================================
// HEADER
// ========================================== */}


//       <View style={styles.header}>

//         <TouchableOpacity

//           style={styles.menuBtn}

//           onPress={() =>

//             router.push(

//               '/(tabs)/dashboard'

//             )

//           }

//           activeOpacity={0.7}

//         >

//           <Ionicons

//             name="arrow-back"

//             size={24}

//             color="#1a1a1a"

//           />

//         </TouchableOpacity>


//         <View

//           style={styles.headerTitle}

//         >

//           <Text style={styles.title}>

//             Inlet / Sensors

//           </Text>


//           <Text

//             style={styles.subtitle}

//           >

//             Automatic Mode

//           </Text>

//         </View>


//         <View

//           style={styles.offlineBadge}

//         >

//           <Text

//             style={styles.offlineText}

//           >

//             Offline

//           </Text>

//         </View>

//       </View>


//       <ScrollView

//         style={styles.scroll}

//         contentContainerStyle={

//           styles.scrollContent

//         }

//         showsVerticalScrollIndicator={

//           false

//         }

//       >


// {/* ==========================================
// SYSTEM OVERVIEW
// ========================================== */}


//         <View style={styles.card}>

//           <Text

//             style={styles.cardTitle}

//           >

//             System Overview

//           </Text>


//           <TouchableOpacity

//             style={[

//               styles.startBtn,

//               isSystemRunning &&

//               styles.startBtnDisabled,

//             ]}

//             activeOpacity={0.85}

//             onPress={

//               handleStartSystem

//             }

//             disabled={

//               isSystemRunning

//             }

//           >

//             <Ionicons

//               name="power"

//               size={20}

//               color="#fff"

//             />


//             <Text

//               style={styles.startBtnText}

//             >

//               {isSystemRunning

//                 ? 'SYSTEM RUNNING'

//                 : 'START SYSTEM'}

//             </Text>

//           </TouchableOpacity>


//           <TouchableOpacity

//             style={styles.stopBtn}

//             activeOpacity={0.85}

//             onPress={

//               handleStopSystem

//             }

//           >

//             <Ionicons

//               name="stop"

//               size={20}

//               color="#ef5350"

//             />


//             <Text

//               style={styles.stopBtnText}

//             >

//               STOP SYSTEM

//             </Text>

//           </TouchableOpacity>

//         </View>


// {/* ==========================================
// SOLENOID VALVES
// ========================================== */}


//         <View style={styles.card}>

//           <View

//             style={styles.rowBetween}

//           >

//             <View style={styles.row}>

//               <MaterialCommunityIcons

//                 name="pipe-valve"

//                 size={26}

//                 color="#1e88e5"

//               />


//               <View

//                 style={{

//                   marginLeft: 12,

//                 }}

//               >

//                 <Text

//                   style={

//                     styles.sectionTitle

//                   }

//                 >

//                   Solenoid Valves

//                 </Text>


//                 <Text

//                   style={

//                     styles.sectionSub

//                   }

//                 >

//                   {valves.length} Valves

//                 </Text>

//               </View>

//             </View>


//             <Toggle

//               active={valves.some(

//                 (valve: any) =>

//                   String(

//                     valve.status

//                   ).toUpperCase() ===

//                   'ACTIVE'

//               )}

//               onPress={() =>

//                 setSolenoidActive(

//                   !solenoidActive

//                 )

//               }

//             />

//           </View>


//           <View

//             style={styles.divider}

//           />


//           {valves.map(

//             (valve: any) => {

//               const isOn =

//                 String(

//                   valve.current_state

//                 ).toUpperCase() ===

//                 'ON';


//               return (

//                 <View

//                   style={

//                     styles.itemRow

//                   }

//                   key={valve.id}

//                 >

//                   <Text

//                     style={

//                       styles.itemLabel

//                     }

//                   >

//                     {valve.name}

//                   </Text>


//                   <View

//                     style={

//                       styles.statusRight

//                     }

//                   >

//                     <Text

//                       style={[

//                         styles.statusText,

//                         {

//                           color: isOn

//                             ? '#2e7d32'

//                             : '#616161',

//                         },

//                       ]}

//                     >

//                       {isOn

//                         ? 'Open'

//                         : 'Closed'}

//                     </Text>


//                     <View

//                       style={[

//                         styles.dot,

//                         {

//                           backgroundColor:

//                             isOn

//                               ? '#2e7d32'

//                               : '#9e9e9e',

//                         },

//                       ]}

//                     />

//                   </View>

//                 </View>

//               );

//             }

//           )}

//         </View>


// {/* ==========================================
// INLET PUMP
// ========================================== */}


//         <View style={styles.card}>

//           <View

//             style={styles.rowBetween}

//           >

//             <View style={styles.row}>

//               <MaterialCommunityIcons

//                 name="pump"

//                 size={26}

//                 color="#1e88e5"

//               />


//               <View

//                 style={{

//                   marginLeft: 12,

//                 }}

//               >

//                 <Text

//                   style={

//                     styles.sectionTitle

//                   }

//                 >

//                   Inlet Pump 1

//                 </Text>


//                 <Text

//                   style={

//                     styles.sectionSub

//                   }

//                 >

//                   {inletPump?.status ||

//                     'INACTIVE'}

//                 </Text>

//               </View>

//             </View>


//             <Toggle

//               active={

//                 String(

//                   inletPump?.status

//                 ).toUpperCase() ===

//                 'ACTIVE'

//               }

//               onPress={() =>

//                 setInletPumpActive(

//                   !inletPumpActive

//                 )

//               }

//             />

//           </View>


//           <View

//             style={styles.divider}

//           />


//           <View

//             style={styles.itemRow}

//           >

//             <View>

//               <Text

//                 style={

//                   styles.itemLabelSmall

//                 }

//               >

//                 Status

//               </Text>


//               <Text

//                 style={

//                   styles.itemLabel

//                 }

//               >

//                 {inletPump?.current_state ||

//                   '--'}

//               </Text>

//             </View>


//             <View

//               style={{

//                 alignItems:

//                   'flex-end',

//               }}

//             >

//               <Text

//                 style={

//                   styles.itemLabelSmall

//                 }

//               >

//                 {String(

//                   inletPump?.current_state

//                 ).toUpperCase() ===

//                   'ON'

//                   ? 'Start Time'

//                   : 'End Time'}

//               </Text>


//               <Text style={styles.itemLabel}>

//                 {String(inletPump?.current_state).toUpperCase() === 'ON'

//                   ? formatOnlyTime(inletPump?.start_time)

//                   : formatOnlyTime(inletPump?.end_time)}

//               </Text>

//             </View>

//           </View>

//         </View>


// {/* ==========================================
// CONTACTOR SENSORS
// ========================================== */}


//         <View style={styles.card}>

//           <View

//             style={styles.rowBetween}

//           >

//             <View style={styles.row}>

//               <Ionicons

//                 name="swap-vertical"

//                 size={26}

//                 color="#1e88e5"

//               />


//               <View

//                 style={{

//                   marginLeft: 12,

//                 }}

//               >

//                 <Text

//                   style={

//                     styles.sectionTitle

//                   }

//                 >

//                   Contactor Sensors

//                 </Text>


//                 <Text

//                   style={

//                     styles.sectionSub

//                   }

//                 >

//                   {contactorSensors.length}{' '}

//                   Sensors

//                 </Text>

//               </View>

//             </View>


//             <Toggle

//               active={contactorSensors.some(

//                 (sensor: any) =>

//                   String(

//                     sensor.status

//                   ).toUpperCase() ===

//                   'ACTIVE'

//               )}

//               onPress={() =>

//                 setContactorActive(

//                   !contactorActive

//                 )

//               }

//             />

//           </View>


//           <View

//             style={styles.divider}

//           />


//           {contactorSensors.map(

//             (sensor: any) => {

//               const isOn =

//                 String(

//                   sensor.current_state

//                 ).toUpperCase() ===

//                 'ON';


//               return (

//                 <View

//                   style={

//                     styles.itemRow

//                   }

//                   key={sensor.id}

//                 >

//                   <Text

//                     style={

//                       styles.itemLabel

//                     }

//                   >

//                     {sensor.name}

//                   </Text>


//                   <View

//                     style={

//                       styles.statusRight

//                     }

//                   >

//                     <Text

//                       style={[

//                         styles.statusText,

//                         {

//                           color: isOn

//                             ? '#2e7d32'

//                             : '#616161',

//                         },

//                       ]}

//                     >

//                       {sensor.current_state ||

//                         '--'}

//                     </Text>


//                     <View

//                       style={[

//                         styles.dot,

//                         {

//                           backgroundColor:

//                             isOn

//                               ? '#2e7d32'

//                               : '#9e9e9e',

//                         },

//                       ]}

//                     />

//                   </View>

//                 </View>

//               );

//             }

//           )}

//         </View>


// {/* ==========================================
// AUTOMATIC PROCESS
// ========================================== */}


//         <View style={styles.card}>

//           <Text

//             style={styles.cardTitle}

//           >

//             Automatic Process

//           </Text>


//           {automaticProcesses.map(

//             (

//               process: any,

//               index: number

//             ) => {

//               const processEquipment =

//                 process.equipment ||

//                 [];


//               // return processEquipment.map(

//               //   (

//               //     equipment: any

//               //   ) => {

//               //     const isOn =

//               //       String(

//               //         equipment.state

//               //       ).toUpperCase() ===

//               //       'ON';


//               //     return (

//               //       <View

//               //         key={`${process.execution_id}-${equipment.id}`}

//               //         style={

//               //           styles.processRow

//               //         }

//               //       >

//               return processEquipment.map(
//   (
//     equipment: any,
//     equipmentIndex: number
//   ) => {
//     const isOn =
//       String(
//         equipment.state
//       ).toUpperCase() === 'ON';

//     return (
//       <View
//         key={`${process.execution_id}-${equipment.id}-${equipmentIndex}`}
//         style={
//           styles.processRow
//         }
//       >

//                       {/* Number */}


//                       <View

//                         style={

//                           styles.processNumber

//                         }

//                       >

//                         <Text

//                           style={

//                             styles.processNumberText

//                           }

//                         >

//                           {String(

//                             index + 1

//                           ).padStart(

//                             2,

//                             '0'

//                           )}

//                         </Text>

//                       </View>


//                       {/* Icon */}


//                       <View

//                         style={

//                           styles.processIcon

//                         }

//                       >

//                         {equipment.equipment_type ===

//                           'Solenoid Valves' ? (

//                           <MaterialCommunityIcons

//                             name="pipe-valve"

//                             size={20}

//                             color="#1e88e5"

//                           />

//                         ) : equipment.equipment_type ===

//                           'Inlet Pump 1' ? (

//                           <MaterialCommunityIcons

//                             name="pump"

//                             size={20}

//                             color="#1e88e5"

//                           />

//                         ) : equipment.equipment_type ===

//                           'Contactor Sensors' ? (

//                           <Ionicons

//                             name="wifi"

//                             size={20}

//                             color="#1e88e5"

//                           />

//                         ) : (

//                           <Ionicons

//                             name="hardware-chip-outline"

//                             size={20}

//                             color="#1e88e5"

//                           />

//                         )}

//                       </View>


//                       {/* Equipment */}


//                       <View

//                         style={

//                           styles.processInfo

//                         }

//                       >

//                         <Text

//                           style={

//                             styles.processTitle

//                           }

//                         >

//                           {equipment.name}

//                         </Text>


//                         <Text

//                           style={

//                             styles.processType

//                           }

//                         >

//                           {

//                             equipment.equipment_type

//                           }

//                         </Text>

//                       </View>


//                       {/* Status + Time */}


//                       <View

//                         style={

//                           styles.processStatusContainer

//                         }

//                       >

//                         <Text

//                           style={[

//                             styles.processState,

//                             {

//                               color:

//                                 isOn

//                                   ? '#16A34A'

//                                   : '#DC2626',

//                             },

//                           ]}

//                         >

//                           {

//                             equipment.state

//                           }

//                         </Text>


//                         <Text

//                           style={

//                             styles.processTimeLabel

//                           }

//                         >

//                           {isOn

//                             ? 'Start Time'

//                             : 'End Time'}

//                         </Text>


//                         <Text

//                           style={

//                             styles.processTime

//                           }

//                         >

//                           {isOn

//                             ? formatTime(

//                               equipment.started_at

//                             )

//                             : formatTime(

//                               equipment.completed_at

//                             )}

//                         </Text>

//                       </View>

//                     </View>

//                   );

//                 }

//               );

//             }

//           )}

//         </View>


//         {/* ==========================================

// TANK FILLING

// ========================================== */}


//         <View style={styles.card}>

//           <Text

//             style={styles.cardTitle}

//           >

//             Tank Filling

//           </Text>


//           <View

//             style={styles.tankRow}

//           >

//             <Text

//               style={styles.tankLabel}

//             >

//               Wastewater Tank

//             </Text>


//             <Text

//               style={styles.tankPercent}

//             >

//               65%

//             </Text>

//           </View>


//           <View

//             style={styles.progressBg}

//           >

//             <View

//               style={[

//                 styles.progressFill,

//                 {

//                   width: '65%',

//                   backgroundColor:

//                     '#1e88e5',

//                 },

//               ]}

//             />

//           </View>


//           <View

//             style={[

//               styles.tankRow,

//               {

//                 marginTop: 18,

//               },

//             ]}

//           >

//             <Text

//               style={styles.tankLabel}

//             >

//               Normal Water Tank

//             </Text>


//             <Text

//               style={styles.tankPercent}

//             >

//               42%

//             </Text>

//           </View>


//           <View

//             style={styles.progressBg}

//           >

//             <View

//               style={[

//                 styles.progressFill,

//                 {

//                   width: '42%',

//                   backgroundColor:

//                     '#26a69a',

//                 },

//               ]}

//             />

//           </View>

//         </View>


//         {/* ==========================================

// LOG

// ========================================== */}


//         <View style={styles.card}>

//           <View

//             style={styles.rowBetween}

//           >

//             <View style={styles.row}>

//               <Ionicons

//                 name="document-text-outline"

//                 size={22}

//                 color="#00897b"

//               />


//               <View

//                 style={{

//                   marginLeft: 10,

//                 }}

//               >

//                 <Text

//                   style={

//                     styles.sectionTitle

//                   }

//                 >

//                   Log

//                 </Text>


//                 <Text

//                   style={

//                     styles.sectionSub

//                   }

//                 >

//                   Recent Activity

//                 </Text>

//               </View>

//             </View>


//             <TouchableOpacity>

//               <Text

//                 style={styles.viewAll}

//               >

//                 View All ›

//               </Text>

//             </TouchableOpacity>

//           </View>


//           <View

//             style={styles.divider}

//           />


//           {processLogs.map(

//             (log: any) => (

//               <TouchableOpacity

//                 style={

//                   styles.logRow

//                 }

//                 key={log.id}

//               >

//                 <Text

//                   style={

//                     styles.logTime

//                   }

//                 >

//                   {log.started_at

//                     ? formatTime(

//                       log.started_at

//                     )

//                     : '--'}

//                 </Text>


//                 <Text

//                   style={

//                     styles.logText

//                   }

//                 >

//                   {log.process_name ||

//                     '--'}

//                 </Text>


//                 <Ionicons

//                   name="chevron-forward"

//                   size={18}

//                   color="#bdbdbd"

//                 />

//               </TouchableOpacity>

//             )

//           )}

//         </View>


//         <View

//           style={{ height: 40 }}

//         />


//       </ScrollView>

//     </SafeAreaView>

//   );

// }


// // ======================================================

// // STYLES

// // ======================================================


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

//     shadowOffset: {

//       width: 0,

//       height: 1,

//     },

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


//   startBtnDisabled: {

//     backgroundColor: '#9e9e9e',

//     opacity: 0.7,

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


//   stopBtnText: {

//     color: '#ef5350',

//     fontSize: 15,

//     fontWeight: '700',

//     marginLeft: 8,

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


//   // ============================================

//   // Automatic Process

//   // ============================================


//   processRow: {

//     flexDirection: 'row',

//     alignItems: 'center',

//     marginBottom: 16,

//   },


//   processNumber: {

//     width: 32,

//     height: 32,

//     borderRadius: 16,

//     backgroundColor: '#F3F4F6',

//     alignItems: 'center',

//     justifyContent: 'center',

//     marginRight: 10,

//   },


//   processNumberText: {

//     fontSize: 12,

//     fontWeight: '700',

//     color: '#6B7280',

//   },


//   processIcon: {

//     width: 40,

//     height: 40,

//     borderRadius: 20,

//     backgroundColor: '#F3F4F6',

//     alignItems: 'center',

//     justifyContent: 'center',

//     marginRight: 12,

//   },


//   processInfo: {

//     flex: 1,

//     justifyContent: 'center',

//   },


//   processTitle: {

//     fontSize: 14,

//     fontWeight: '600',

//     color: '#111827',

//     marginBottom: 3,

//   },


//   processType: {

//     fontSize: 12,

//     color: '#6B7280',

//   },


//   processStatusContainer: {

//     width: 95,

//     alignItems: 'flex-end',

//     justifyContent: 'center',

//   },


//   processState: {

//     fontSize: 13,

//     fontWeight: '700',

//     marginLeft: 10,

//   },


//   processTimeLabel: {

//     fontSize: 11,

//     color: '#9CA3AF',

//     marginTop: 6,

//     marginBottom: 2,

//   },


//   processTime: {

//     fontSize: 12,

//     color: '#374151',

//     fontWeight: '500',

//   },


//   // ============================================

//   // Tank

//   // ============================================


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


//   // ============================================

//   // Log

//   // ============================================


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

//     width: 90,

//     fontSize: 12,

//     color: '#757575',

//   },


//   logText: {

//     flex: 1,

//     fontSize: 14,

//     color: '#424242',

//   },

// });





import React, { useCallback, useContext, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {
  connectHeartbeatMqtt,
  HeartbeatStatus,
} from '@/api/mqttHeartbeat';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { CustomSnackBarContext } from '@/contexts/CustomSnackBarContext';
import {

  getStageStatus,
  startTreatmentStage,
  stopTreatmentStage,
  getStageProcessLogs,
  getStageLiveAlerts,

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

export default function CleanWaterScreen() {

  // ============================================
  // UI Toggle States
  // ============================================

  const { showSnackBar } = useContext(CustomSnackBarContext);
  // Toggle states - UI kept unchanged

  const [solenoidActive, setSolenoidActive] = useState(false);
  const [flowSensorActive, setFlowSensorActive] = useState(false);
  const [inletPumpActive, setInletPumpActive] = useState(false);
  const [contactorActive, setContactorActive] = useState(false);

  const [isSystemRunning, setIsSystemRunning] = useState(false);

  // API data

  const [stageData, setStageData] = useState<any>(null)

  // Automatic Process data from API

  const automaticProcesses = stageData?.timeline || [];

  const [processLogs, setProcessLogs] = useState<any[]>([]);

  const [heartbeatStatus, setHeartbeatStatus] =
    useState<HeartbeatStatus>('OFFLINE');

  const [liveAlerts, setLiveAlerts] = useState<any[]>([]);

  // MQTT Heartbeat Connection
  useFocusEffect(
    useCallback(() => {
      let disconnect: (() => void) | undefined;
      let isActive = true;

      const startHeartbeat = async () => {
        try {
          const controllerId = await AsyncStorage.getItem(
            'CleanWaterControllerId'
          );

          console.log('Clean Water Controller ID:', controllerId);

          if (!isActive || !controllerId) {
            console.log('Clean Water Controller ID not found');
            return;
          }

          disconnect = connectHeartbeatMqtt(
            controllerId,
            (status: HeartbeatStatus) => {
              console.log('Clean Water Heartbeat Status:', status);
              setHeartbeatStatus(status);
            }
          );
        } catch (error) {
          console.log('Clean Water MQTT Error:', error);
        }
      };

      console.log('Connecting Clean Water MQTT...');
      startHeartbeat();

      return () => {
        console.log('Disconnecting Clean Water MQTT...');
        isActive = false;
        disconnect?.();
        setHeartbeatStatus('OFFLINE');
      };
    }, [])
  );

  const fetchStageStatus = useCallback(async () => {
    try {
      const stageId = await AsyncStorage.getItem('cleanWaterStageId');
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

        'cleanWaterStageId'

      );
      console.log('Process Logs Stage ID:', stageId);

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

      const stageId = await AsyncStorage.getItem('cleanWaterStageId');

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

  const handleStopSystem = async () => {

    try {

      const stageId = await AsyncStorage.getItem('cleanWaterStageId');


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


  const fetchLiveAlerts = useCallback(async () => {
    try {
      const stageId = await AsyncStorage.getItem('cleanWaterStageId');

      if (!stageId) {
        console.log('Stage ID not found for Live Alerts');
        return;
      }

      const numericStageId = Number(stageId);

      if (isNaN(numericStageId)) {
        console.log('Invalid Stage ID:', stageId);
        return;
      }

      const response = await getStageLiveAlerts(numericStageId);

      if (response?.success && Array.isArray(response?.data)) {
        const latestAlerts = [...response.data]
          .sort(
            (a: any, b: any) =>
              new Date(b.triggered_at).getTime() -
              new Date(a.triggered_at).getTime()
          )
          .slice(0, 5);

        setLiveAlerts(latestAlerts);
      } else {
        setLiveAlerts([]);
      }

    } catch (error: any) {
      console.log(
        'Stage Live Alerts Fetch Error:',
        error.response?.data || error.message
      );
    }
  }, []);


  useFocusEffect(
    useCallback(() => {
      fetchStageStatus();
      fetchStageProcessLogs();
      fetchLiveAlerts();

      const interval = setInterval(() => {
        fetchStageStatus();
        fetchStageProcessLogs();
        fetchLiveAlerts();
      }, 5000);

      return () => {
        clearInterval(interval);
      };
    }, [
      fetchStageStatus,
      fetchStageProcessLogs,
      fetchLiveAlerts,
    ])
  );

  const formatAlertDateTime = (timestamp?: string) => {
    if (!timestamp) return '--';

    const date = new Date(timestamp);

    if (isNaN(date.getTime())) return '--';

    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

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



  // ============================================
  // UI
  // ============================================


  return (

    <SafeAreaView

      style={styles.container}

    >

      <StatusBar

        barStyle="dark-content"

        backgroundColor="#fff"

      />


      {/* ==========================================

HEADER

========================================== */}


      <View style={styles.header}>

        <TouchableOpacity

          style={styles.menuBtn}

          onPress={() =>

            router.push(

              '/(tabs)/dashboard'

            )

          }

          activeOpacity={0.7}

        >

          <Ionicons

            name="arrow-back"

            size={24}

            color="#1a1a1a"

          />

        </TouchableOpacity>


        <View

          style={styles.headerTitle}

        >

          <Text style={styles.title}>

            Inlet / Clean Water

          </Text>


          <Text

            style={styles.subtitle}

          >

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
              styles.statusDot,
              {
                backgroundColor:
                  heartbeatStatus === 'ONLINE' ? '#16A34A' : '#DC2626',
              },
            ]}
          />

          <Text
            style={[
              styles.offlineText,
              {
                color:
                  heartbeatStatus === 'ONLINE' ? '#16A34A' : '#DC2626',
              },
            ]}
          >
            {heartbeatStatus === 'ONLINE' ? 'Online' : 'Offline'}
          </Text>
        </View>

      </View>


      <ScrollView

        style={styles.scroll}

        contentContainerStyle={

          styles.scrollContent

        }

        showsVerticalScrollIndicator={

          false

        }

      >


        {/* ==========================================

SYSTEM OVERVIEW

========================================== */}


        <View style={styles.card}>

          <Text

            style={styles.cardTitle}

          >

            System Overview

          </Text>


          <TouchableOpacity

            style={[

              styles.startBtn,

              isSystemRunning &&

              styles.startBtnDisabled,

            ]}

            activeOpacity={0.85}

            onPress={

              handleStartSystem

            }

            disabled={

              isSystemRunning

            }

          >

            <Ionicons

              name="power"

              size={20}

              color="#fff"

            />


            <Text

              style={styles.startBtnText}

            >

              {isSystemRunning

                ? 'SYSTEM RUNNING'

                : 'START SYSTEM'}

            </Text>

          </TouchableOpacity>


          <TouchableOpacity

            style={styles.stopBtn}

            activeOpacity={0.85}

            onPress={

              handleStopSystem

            }

          >

            <Ionicons

              name="stop"

              size={20}

              color="#ef5350"

            />


            <Text

              style={styles.stopBtnText}

            >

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

                    {/* <Text style={styles.processTimeLabel}>
              Timestamp
            </Text> */}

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



        {/* ==========================================

TANK FILLING

========================================== */}


        <View style={styles.card}>

          <Text

            style={styles.cardTitle}

          >

            Tank Filling

          </Text>


          <View

            style={styles.tankRow}

          >

            <Text

              style={styles.tankLabel}

            >

              Wastewater Tank

            </Text>


            <Text

              style={styles.tankPercent}

            >

              65%

            </Text>

          </View>


          <View

            style={styles.progressBg}

          >

            <View

              style={[

                styles.progressFill,

                {

                  width: '65%',

                  backgroundColor:

                    '#1e88e5',

                },

              ]}

            />

          </View>


          <View

            style={[

              styles.tankRow,

              {

                marginTop: 18,

              },

            ]}

          >

            <Text

              style={styles.tankLabel}

            >

              Normal Water Tank

            </Text>


            <Text

              style={styles.tankPercent}

            >

              42%

            </Text>

          </View>


          <View

            style={styles.progressBg}

          >

            <View

              style={[

                styles.progressFill,

                {

                  width: '42%',

                  backgroundColor:

                    '#26a69a',

                },

              ]}

            />

          </View>

        </View>


        {/* ==========================================

LOG

========================================== */}


        {/* <View style={styles.card}>

          <View

            style={styles.rowBetween}

          >

            <View style={styles.row}>

              <Ionicons

                name="document-text-outline"

                size={22}

                color="#00897b"

              />


              <View

                style={{

                  marginLeft: 10,

                }}

              >

                <Text

                  style={

                    styles.sectionTitle

                  }

                >

                  Log

                </Text>


                <Text

                  style={

                    styles.sectionSub

                  }

                >

                  Recent Activity

                </Text>

              </View>

            </View>


            <TouchableOpacity>

              <Text

                style={styles.viewAll}

              >

                View All ›

              </Text>

            </TouchableOpacity>

          </View>


          <View

            style={styles.divider}

          />


          {processLogs.map(

            (log: any) => (

              <TouchableOpacity

                style={

                  styles.logRow

                }

                key={log.id}

              >

                <Text

                  style={

                    styles.logTime

                  }

                >

                  {log.started_at

                    ? formatTime(

                      log.started_at

                    )

                    : '--'}

                </Text>


                <Text

                  style={

                    styles.logText

                  }

                >

                  {log.process_name ||

                    '--'}

                </Text>


                <Ionicons

                  name="chevron-forward"

                  size={18}

                  color="#bdbdbd"

                />

              </TouchableOpacity>

            )

          )}

        </View>


        <View

          style={{ height: 40 }}

        /> */}
        {/* ========== LIVE ALERTS ========== */}

        <View style={styles.liveAlertsCard}>

          {/* Header */}
          <View style={styles.liveAlertsHeader}>

            <View style={styles.liveAlertsTitleContainer}>
              <Ionicons
                name="notifications"
                size={25}
                color="#FF9800"
              />

              <View style={{ marginLeft: 12 }}>
                <Text style={styles.liveAlertsTitle}>
                  Live Alerts
                </Text>

                <Text style={styles.liveAlertsSubtitle}>
                  Latest Notifications
                </Text>
              </View>
            </View>

            <View style={styles.liveBadge}>
              <View style={styles.liveBadgeDot} />

              <Text style={styles.liveBadgeText}>
                Live
              </Text>
            </View>

          </View>

          <View style={styles.liveAlertsDivider} />

          {/* Latest 5 Alerts */}
          {liveAlerts.length > 0 ? (

            liveAlerts.map((alert: any) => (

              <View
                key={alert.id}
                style={styles.liveAlertItem}
              >

                <View style={styles.liveAlertContent}>

                  {/* Alert Message */}
                  <Text style={styles.liveAlertMessage}>
                    {alert.message || '--'}
                  </Text>

                  {/* Alert Date and Time */}
                  <View style={styles.liveAlertDateContainer}>

                    <Ionicons
                      name="time-outline"
                      size={15}
                      color="#64748B"
                    />

                    <Text style={styles.liveAlertDate}>
                      {formatAlertDateTime(alert.triggered_at)}
                    </Text>

                  </View>

                </View>

              </View>

            ))

          ) : (

            <Text style={styles.noLiveAlerts}>
              No alerts available.
            </Text>

          )}

        </View>

      </ScrollView>

    </SafeAreaView>

  );

}


// ======================================================

// STYLES

// ======================================================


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

  onlineBadge: {
    backgroundColor: '#DCFCE7',
    borderColor: '#86EFAC',
    borderWidth: 1,
  },

  offlineText: {
    fontSize: 12,
    fontWeight: '600',
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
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


  startBtnDisabled: {

    backgroundColor: '#9e9e9e',

    opacity: 0.7,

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


  stopBtnText: {

    color: '#ef5350',

    fontSize: 15,

    fontWeight: '700',

    marginLeft: 8,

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


  // ============================================

  // Automatic Process

  // ============================================


  processRow: {

    flexDirection: 'row',

    alignItems: 'center',

    marginBottom: 16,

  },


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


  processInfo: {

    flex: 1,

    justifyContent: 'center',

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


  processStatusContainer: {

    width: 95,

    alignItems: 'flex-end',

    justifyContent: 'center',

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


  // ============================================

  // Tank

  // ============================================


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


  // ============================================

  // Log

  // ============================================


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

    width: 90,

    fontSize: 12,

    color: '#757575',

  },


  logText: {

    flex: 1,

    fontSize: 14,

    color: '#424242',

  },


  liveAlertsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    marginTop: 15,
    marginHorizontal: 0,

    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },

  liveAlertsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 12,
  },

  liveAlertsTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  liveAlertsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },

  liveAlertsSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 2,
  },

  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  liveBadgeDot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: '#16A34A',
    marginRight: 7,
  },

  liveBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#15803D',
  },

  liveAlertsDivider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginBottom: 2,
  },

  liveAlertItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },

  liveAlertDot: {
    width: 8,
    height: 8,
    borderRadius: 7,
    marginTop: 5,
    marginRight: 16,
  },

  liveAlertContent: {
    flex: 1,
  },

  liveAlertMessage: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    lineHeight: 20,
  },

  liveAlertDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },

  liveAlertDate: {
    fontSize: 12,
    color: '#64748B',
    marginLeft: 6,
  },
  noLiveAlerts: {
    fontSize: 13,
    color: '#94A3B8',
    textAlign: 'center',
    paddingVertical: 18,
  },

});