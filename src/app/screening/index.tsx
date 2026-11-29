// import { View, Text, StyleSheet } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';

// export default function DashboardScreen() {
//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.content}>
//         <Text style={styles.title}>Dashboard</Text>
//         <Text style={styles.subtitle}>Screening Dashboard Page</Text>
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F5F7FA',
//   },
//   content: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: '700',
//     color: '#111827',
//   },
//   subtitle: {
//     fontSize: 14,
//     color: '#6B7280',
//     marginTop: 8,
//   },
// });


import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import {
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

import { router } from 'expo-router';

type Equipment = {
  id: number;
  name: string;
  equipment_type: string;
  status: string;
  current_state: string;
  start_time: string | null;
  end_time: string | null;
};

// =====================================================
// STATIC SCREENING DATA
// =====================================================

const initialEquipment = [
  {
    id: 1,
    name: 'Screening Solenoid Valve',
    equipment_type: 'Solenoid Valves',
    status: 'ACTIVE',
    current_state: 'ON',
    start_time: '09:15:00',
    end_time: null,
  },
  {
    id: 2,
    name: 'Screening Inlet Pump',
    equipment_type: 'Inlet Pump 1',
    status: 'ACTIVE',
    current_state: 'ON',
    start_time: '09:20:00',
    end_time: null,
  },
  {
    id: 3,
    name: 'Contactor Sensor 1',
    equipment_type: 'Contactor Sensors',
    status: 'ACTIVE',
    current_state: 'ON',
    start_time: '09:25:00',
    end_time: null,
  },
  {
    id: 4,
    name: 'Contactor Sensor 2',
    equipment_type: 'Contactor Sensors',
    status: 'ACTIVE',
    current_state: 'ON',
    start_time: '09:25:00',
    end_time: null,
  },
];

const initialProcesses = [
  {
    execution_id: 1,
    process_name: 'Valve Open',
    status: 'COMPLETED',
    started_at: '2026-11-29T09:15:00',
    completed_at: '2026-11-29T09:16:00',
    equipment: [
      {
        id: 1,
        name: 'Screening Solenoid Valve',
        equipment_type: 'Solenoid Valves',
        state: 'ON',
        started_at: '2026-11-29T09:15:00',
        completed_at: null,
      },
    ],
  },
  {
    execution_id: 2,
    process_name: 'Pump Motor Start',
    status: 'COMPLETED',
    started_at: '2026-11-29T09:20:00',
    completed_at: '2026-11-29T09:21:00',
    equipment: [
      {
        id: 2,
        name: 'Screening Inlet Pump',
        equipment_type: 'Inlet Pump 1',
        state: 'ON',
        started_at: '2026-11-29T09:20:00',
        completed_at: null,
      },
    ],
  },
  {
    execution_id: 3,
    process_name: 'Sensor On',
    status: 'COMPLETED',
    started_at: '2026-11-29T09:25:00',
    completed_at: '2026-11-29T09:26:00',
    equipment: [
      {
        id: 3,
        name: 'Contactor Sensor 1',
        equipment_type: 'Contactor Sensors',
        state: 'ON',
        started_at: '2026-11-29T09:25:00',
        completed_at: null,
      },
      {
        id: 4,
        name: 'Contactor Sensor 2',
        equipment_type: 'Contactor Sensors',
        state: 'ON',
        started_at: '2026-11-29T09:25:00',
        completed_at: null,
      },
    ],
  },
];

const initialLogs = [
  {
    id: 1,
    process_name: 'Screening System Started',
    started_at: '2026-11-29T09:15:00',
  },
  {
    id: 2,
    process_name: 'Solenoid Valve Opened',
    started_at: '2026-11-29T09:16:00',
  },
  {
    id: 3,
    process_name: 'Inlet Pump Started',
    started_at: '2026-11-29T09:20:00',
  },
  {
    id: 4,
    process_name: 'Contactor Sensors Activated',
    started_at: '2026-11-29T09:25:00',
  },
];

// =====================================================
// MAIN SCREEN
// =====================================================

export default function ScreeningScreen() {

  // =====================================================
  // EQUIPMENT STATES
  // =====================================================

  const [equipment, setEquipment] = useState<Equipment[]>(initialEquipment);

  const [isSystemRunning, setIsSystemRunning] =
    useState(false);

  // =====================================================
  // FORMAT TIME
  // =====================================================

  const formatTime = (timestamp?: string | null) => {

    if (!timestamp) {
      return '--';
    }

    const date = new Date(timestamp);

    if (isNaN(date.getTime())) {
      return '--';
    }

    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  };

  const formatOnlyTime = (time?: string | null) => {

    if (!time) {
      return '--';
    }

    const parts = time.split(':');

    if (parts.length < 2) {
      return '--';
    }

    const hours = Number(parts[0]);
    const minutes = Number(parts[1]);
    const seconds = Number(parts[2] || 0);

    if (
      isNaN(hours) ||
      isNaN(minutes) ||
      isNaN(seconds)
    ) {
      return '--';
    }

    const date = new Date();

    date.setHours(hours, minutes, seconds, 0);

    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  };

  // =====================================================
  // START SYSTEM
  // =====================================================

  const handleStartSystem = () => {

    if (isSystemRunning) {
      return;
    }

    setIsSystemRunning(true);

    setEquipment(previous =>
      previous.map(item => ({
        ...item,
        status: 'ACTIVE',
        current_state: 'ON',
      }))
    );
  };

  // =====================================================
  // STOP SYSTEM
  // =====================================================

  const handleStopSystem = () => {

    if (!isSystemRunning) {
      return;
    }

    setIsSystemRunning(false);

    setEquipment(previous =>
      previous.map(item => ({
        ...item,
        status: 'INACTIVE',
        current_state: 'OFF',
        end_time: new Date().toTimeString().slice(0, 8),
      }))
    );
  };

  // =====================================================
  // EQUIPMENT TOGGLE
  // =====================================================

  const handleEquipmentToggle = (
    equipmentType: string
  ) => {

    setEquipment(previous =>
      previous.map(item => {

        if (item.equipment_type !== equipmentType) {
          return item;
        }

        const isActive = item.current_state === 'ON';

        return {
          ...item,
          current_state: isActive ? 'OFF' : 'ON',
          status: isActive ? 'INACTIVE' : 'ACTIVE',
          start_time: isActive
            ? item.start_time
            : new Date().toTimeString().slice(0, 8),
          end_time: isActive
            ? new Date().toTimeString().slice(0, 8)
            : null,
        };
      })
    );
  };

  // =====================================================
  // EQUIPMENT FILTERING
  // =====================================================

  const valves = equipment.filter(
    item => item.equipment_type === 'Solenoid Valves'
  );

  const inletPump = equipment.find(
    item => item.equipment_type === 'Inlet Pump 1'
  );

  const contactorSensors = equipment.filter(
    item => item.equipment_type === 'Contactor Sensors'
  );

  // =====================================================
  // STATIC PROCESS DATA
  // =====================================================

  const processes = initialProcesses.map(process => ({
    ...process,
    equipment: process.equipment.map(item => {

      const currentEquipment = equipment.find(
        current => current.id === item.id
      );

      return {
        ...item,
        state: currentEquipment?.current_state || item.state,
        started_at: currentEquipment?.start_time
          ? `2026-11-29T${currentEquipment.start_time}`
          : item.started_at,
        completed_at: currentEquipment?.end_time
          ? `2026-11-29T${currentEquipment.end_time}`
          : null,
      };
    }),
  }));

  // =====================================================
  // TOGGLE COMPONENT
  // =====================================================

  const Toggle = ({
    active,
    onPress,
  }: {
    active: boolean;
    onPress: () => void;
  }) => (

    <TouchableOpacity
      style={styles.toggleContainer}
      onPress={onPress}
      activeOpacity={0.8}
    >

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
          DEACTIVE
        </Text>
      </View>

    </TouchableOpacity>
  );

  // =====================================================
  // UI
  // =====================================================

  return (

    <SafeAreaView
      style={styles.container}
      edges={['top', 'left', 'right']}
    >

      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
        translucent={false}
      />

      {/* HEADER */}

      <View style={styles.header}>

        <TouchableOpacity
          style={styles.menuBtn}
          onPress={() =>
            router.replace('/(tabs)/dashboard')
          }
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color="#1a1a1a"
          />
        </TouchableOpacity>

        <View style={styles.headerTitle}>

          <Text style={styles.title}>
            Screening System
          </Text>

          <Text style={styles.subtitle}>
            Automatic Mode
          </Text>

        </View>

        <View style={styles.offlineBadge}>
          <Text style={styles.offlineText}>
            Offline
          </Text>
        </View>

      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        {/* SYSTEM OVERVIEW */}

        <View style={styles.card}>

          <View style={styles.rowBetween}>

            <Text style={styles.cardTitle}>
              System Overview
            </Text>

            {/* <TouchableOpacity
              onPress={() =>
                router.push('/screening/settings')
              }
            >
              <Text style={styles.viewAll}>
                Settings ⚙
              </Text>
            </TouchableOpacity> */}

          </View>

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
            disabled={!isSystemRunning}
          >

            <Ionicons
              name="stop"
              size={20}
              color="#ef5350"
            />

            <Text style={styles.stopBtnText}>
              STOP SYSTEM
            </Text>

          </TouchableOpacity>

        </View>

        {/* SOLENOID VALVES */}

        <View style={styles.card}>

          <View style={styles.rowBetween}>

            <View style={styles.row}>

              <MaterialCommunityIcons
                name="pipe-valve"
                size={28}
                color="#1e88e5"
              />

              <View style={{ marginLeft: 12 }}>

                <Text style={styles.sectionTitle}>
                  Solenoid Valves
                </Text>

                <Text style={styles.sectionSub}>
                  {valves.length} Valve
                </Text>

              </View>

            </View>

            <Toggle
              active={valves.some(
                item => item.current_state === 'ON'
              )}
              onPress={() =>
                handleEquipmentToggle('Solenoid Valves')
              }
            />

          </View>

          <View style={styles.divider} />

          {valves.map(valve => {

            const isOn = valve.current_state === 'ON';

            return (

              <View
                key={valve.id}
                style={styles.itemRow}
              >

                <Text style={styles.itemLabel}>
                  {valve.name}
                </Text>

                <View style={styles.statusRight}>

                  <Text
                    style={[
                      styles.statusText,
                      {
                        color: isOn ? '#2e7d32' : '#616161',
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

        {/* INLET PUMP */}

        <View style={styles.card}>

          <View style={styles.rowBetween}>

            <View style={styles.row}>

              <MaterialCommunityIcons
                name="pump"
                size={28}
                color="#1e88e5"
              />

              <View style={{ marginLeft: 12 }}>

                <Text style={styles.sectionTitle}>
                  Inlet Pump 1
                </Text>

                <Text style={styles.sectionSub}>
                  {inletPump?.status || 'INACTIVE'}
                </Text>

              </View>

            </View>

            <Toggle
              active={inletPump?.current_state === 'ON'}
              onPress={() =>
                handleEquipmentToggle('Inlet Pump 1')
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

            <View style={{ alignItems: 'flex-end' }}>

              <Text style={styles.itemLabelSmall}>
                {inletPump?.current_state === 'ON'
                  ? 'Start Time'
                  : 'End Time'}
              </Text>

              <Text style={styles.itemLabel}>
                {inletPump?.current_state === 'ON'
                  ? formatOnlyTime(inletPump?.start_time)
                  : formatOnlyTime(inletPump?.end_time)}
              </Text>

            </View>

          </View>

        </View>

        {/* CONTACTOR SENSORS */}

        <View style={styles.card}>

          <View style={styles.rowBetween}>

            <View style={styles.row}>

              <Ionicons
                name="swap-vertical"
                size={28}
                color="#1e88e5"
              />

              <View style={{ marginLeft: 12 }}>

                <Text style={styles.sectionTitle}>
                  Contactor Sensors
                </Text>

                <Text style={styles.sectionSub}>
                  {contactorSensors.length} Sensors
                </Text>

              </View>

            </View>

            <Toggle
              active={contactorSensors.some(
                item => item.current_state === 'ON'
              )}
              onPress={() =>
                handleEquipmentToggle('Contactor Sensors')
              }
            />

          </View>

          <View style={styles.divider} />

          {contactorSensors.map(sensor => {

            const isOn = sensor.current_state === 'ON';

            return (

              <View
                key={sensor.id}
                style={styles.itemRow}
              >

                <Text style={styles.itemLabel}>
                  {sensor.name}
                </Text>

                <View style={styles.statusRight}>

                  <Text
                    style={[
                      styles.statusText,
                      {
                        color: isOn ? '#2e7d32' : '#616161',
                      },
                    ]}
                  >
                    {sensor.current_state}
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

        {/* AUTOMATIC PROCESS */}

        <View style={styles.card}>

          <Text style={styles.cardTitle}>
            Automatic Process
          </Text>

          {processes.map(process =>

            process.equipment.map((item, index) => {

              const equipmentState =
                String(item.state).toUpperCase();

              const equipmentType = item.equipment_type;

              return (

                <View
                  key={`${process.execution_id}-${item.id}`}
                  style={styles.processRow}
                >

                  {/* STEP NUMBER */}

                  <View style={styles.processNumber}>

                    <Text style={styles.processNumberText}>
                      {String(
                        processes
                          .slice(0, processes.indexOf(process))
                          .reduce(
                            (total, previous) =>
                              total + previous.equipment.length,
                            0
                          ) + index + 1
                      ).padStart(2, '0')}
                    </Text>

                  </View>

                  {/* ICON */}

                  <View style={styles.processIcon}>

                    {equipmentType === 'Solenoid Valves' ? (

                      <MaterialCommunityIcons
                        name="pipe-valve"
                        size={20}
                        color="#1e88e5"
                      />

                    ) : equipmentType === 'Inlet Pump 1' ? (

                      <MaterialCommunityIcons
                        name="pump"
                        size={20}
                        color="#1e88e5"
                      />

                    ) : (

                      <Ionicons
                        name="wifi"
                        size={20}
                        color="#1e88e5"
                      />

                    )}

                  </View>

                  {/* EQUIPMENT INFORMATION */}

                  <View style={styles.processInfo}>

                    <Text style={styles.processTitle}>
                      {item.name}
                    </Text>

                    <Text style={styles.processType}>
                      {item.equipment_type}
                    </Text>

                  </View>

                  {/* STATE AND TIME */}

                  <View style={styles.processStatusContainer}>

                    <Text
                      style={[
                        styles.processState,
                        {
                          color: equipmentState === 'ON'
                            ? '#16A34A'
                            : '#DC2626',
                        },
                      ]}
                    >
                      {equipmentState}
                    </Text>

                    <Text style={styles.processTimeLabel}>
                      {equipmentState === 'ON'
                        ? 'Start Time'
                        : 'End Time'}
                    </Text>

                    <Text style={styles.processTime}>
                      {equipmentState === 'ON'
                        ? formatTime(item.started_at)
                        : formatTime(item.completed_at)}
                    </Text>

                  </View>

                </View>

              );
            })
          )}

        </View>

        {/* TANK FILLING */}

        <View style={styles.card}>

          <Text style={styles.cardTitle}>
            Tank Filling
          </Text>

          <View style={styles.tankRow}>

            <Text style={styles.tankLabel}>
              Screening Tank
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

        </View>

        {/* LOG */}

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

          {initialLogs.map(log => (

            <TouchableOpacity
              style={styles.logRow}
              key={log.id}
            >

              <Text style={styles.logTime}>
                {formatTime(log.started_at)}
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

// =====================================================
// STYLES
// =====================================================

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
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    minHeight: 65,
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
    backgroundColor: '#616161',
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

  // AUTOMATIC PROCESS

  processRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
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
    color: '#374151',
  },

  processStatusContainer: {
    width: 100,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },

  processState: {
    fontSize: 13,
    fontWeight: '700',
  },

  processTimeLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 5,
    marginBottom: 2,
  },

  processTime: {
    fontSize: 12,
    color: '#374151',
    fontWeight: '500',
  },

  // TANK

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

  // LOG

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

});
