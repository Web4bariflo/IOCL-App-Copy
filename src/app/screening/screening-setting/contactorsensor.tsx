
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  getEquipmentManualLogs,
} from '../../../api/screenApi';

import {
  turnOnLevelSensor,
  turnOffLevelSensor,
} from '../../../api/mixingTankApi';

export default function ScreeningContactorSensorScreen() {

  // =========================================================
  // STATES
  // =========================================================

  const [sensorState, setSensorState] =
    useState<'ON' | 'OFF' | null>(null);

  const [startTime, setStartTime] =
    useState<string | null>(null);

  const [endTime, setEndTime] =
    useState<string | null>(null);

  const [duration, setDuration] =
    useState<number | null>(null);

  const [sensorLogs, setSensorLogs] =
    useState<any[]>([]);


  // =========================================================
  // GET SCREENING STAGE ID AND LEVEL SENSOR ID
  // =========================================================

  const getSensorDetails = async () => {

    const storedStageId = await AsyncStorage.getItem(
      'screeningStageId'
    );

    const storedSensorIds = await AsyncStorage.getItem(
      'screeningLevelSensorIds'
    );

    if (!storedStageId || !storedSensorIds) {
      console.log('Stage ID or Level Sensor ID not found');
      return null;
    }

    const stageId = Number(storedStageId);
    const sensorIds = JSON.parse(storedSensorIds);

    if (!Array.isArray(sensorIds) || sensorIds.length === 0) {
      console.log('Level Sensor ID not found');
      return null;
    }

    const equipmentId = Number(sensorIds[0]);

    if (
      !Number.isInteger(stageId) ||
      stageId <= 0 ||
      !Number.isInteger(equipmentId) ||
      equipmentId <= 0
    ) {
      console.log('Invalid Stage ID or Equipment ID');
      return null;
    }

    console.log('Screening Stage ID:', stageId);
    console.log('Screening Level Sensor ID:', equipmentId);

    return {
      stageId,
      equipmentId,
    };
  };


  // =========================================================
  // FETCH SENSOR MANUAL LOGS
  // =========================================================

  const fetchSensorLogs = async (
    updateCurrentState = true
  ) => {
    try {

      const details = await getSensorDetails();

      if (!details) {
        if (updateCurrentState) {
          setSensorState(null);
        }
        return;
      }

      const response = await getEquipmentManualLogs(
        details.equipmentId,
        details.stageId
      );

      console.log('Screening Level Sensor Logs:', response);

      if (response?.success) {

        if (Array.isArray(response.data)) {
          setSensorLogs(response.data.slice(0, 3));
        }

        if (updateCurrentState) {

          if (
            response.current_state === 'ON' ||
            response.current_state === 'OFF'
          ) {
            setSensorState(response.current_state);
          } else {
            setSensorState(null);
          }

        }

      } else if (updateCurrentState) {
        setSensorState(null);
      }

    } catch (error) {
      console.log('Failed to fetch sensor logs:', error);

      if (updateCurrentState) {
        setSensorState(null);
      }
    }
  };


  // =========================================================
  // LOAD MANUAL LOGS
  // =========================================================

  useEffect(() => {
    fetchSensorLogs();
  }, []);


  // =========================================================
  // START LEVEL SENSOR
  // =========================================================

  const handleStartSensor = async () => {

    console.log('START SENSOR button clicked');

    try {

      const details = await getSensorDetails();

      if (!details) {
        return;
      }

      console.log('Calling Level Sensor ENABLE API...');

      const response = await turnOnLevelSensor(
        details.equipmentId,
        details.stageId
      );

      console.log('Screening Level Sensor ON Response:', response);

      if (
        response?.success &&
        response?.data?.current_state === 'ON'
      ) {

        // Update Sensor State
        setSensorState(response.data.current_state);

        // Show Start Time
        setStartTime(response.data.started_at ?? null);

        // Hide End Time
        setEndTime(null);

        // Hide Duration
        setDuration(null);

        // Refresh Manual Logs
        await fetchSensorLogs(false);

      } else {
        console.log('Level Sensor ON not confirmed:', response);
      }

    } catch (error: any) {

      console.log(
        'Level Sensor ON API Status:',
        error.response?.status
      );

      console.log(
        'Level Sensor ON API Error:',
        error.response?.data || error.message
      );

    }
  };


  // =========================================================
  // STOP LEVEL SENSOR
  // =========================================================

  const handleStopSensor = async () => {

    console.log('STOP SENSOR button clicked');

    try {

      const details = await getSensorDetails();

      if (!details) {
        return;
      }

      console.log('Calling Level Sensor DISABLE API...');

      const response = await turnOffLevelSensor(
        details.equipmentId,
        details.stageId
      );

      console.log('Screening Level Sensor OFF Response:', response);

      if (
        response?.success &&
        response?.data?.current_state === 'OFF'
      ) {

        // Update Sensor State
        setSensorState(response.data.current_state);

        // Hide Start Time
        setStartTime(null);

        // Show End Time
        setEndTime(response.data.ended_at ?? null);

        // Show Duration
        setDuration(response.data.duration_seconds ?? null);

        // Refresh Manual Logs
        await fetchSensorLogs(false);

      } else {
        console.log('Level Sensor OFF not confirmed:', response);
      }

    } catch (error: any) {

      console.log(
        'Level Sensor OFF API Status:',
        error.response?.status
      );

      console.log(
        'Level Sensor OFF API Error:',
        error.response?.data || error.message
      );

    }
  };


  // =========================================================
  // FORMAT DATE TIME
  // =========================================================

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


  // =========================================================
  // RETURN UI
  // =========================================================

  return (
    <SafeAreaView style={styles.container}>

      {/* ================= HEADER ================= */}

      <View style={styles.header}>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() =>
            router.navigate('/screening/settings')
          }
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={24}
            color="#1E3A8A"
          />
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>

          <Text style={styles.headerTitle}>
            Level Sensor
          </Text>

          <Text style={styles.headerSubtitle}>
            Manual Control
          </Text>

        </View>

        <View style={styles.backButton} />

      </View>

      <View style={styles.headerBorder} />

      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* ================= SENSOR STATUS CARD ================= */}

        <View style={styles.card}>

          <View style={styles.statusCardContent}>

            <Image
              source={require('@/assets/images/contactor.png')}
              style={styles.sensorLargeIcon}
              resizeMode="contain"
            />

            <View style={styles.statusTextContainer}>

              <Text style={styles.statusTitle}>
                Sensor Status
              </Text>

              <View style={styles.statusRow}>

                <View
                  style={[
                    styles.statusDotGreen,
                    {
                      backgroundColor:
                        sensorState === 'ON'
                          ? '#10B981'
                          : '#9CA3AF',
                    },
                  ]}
                />

                <Text
                  style={[
                    styles.statusTextGreen,
                    {
                      color:
                        sensorState === 'ON'
                          ? '#10B981'
                          : '#6B7280',
                    },
                  ]}
                >
                  {sensorState === 'ON'
                    ? 'Running'
                    : sensorState === 'OFF'
                      ? 'Ready'
                      : 'Unknown'}
                </Text>

              </View>

            </View>

            {/* ON / OFF BADGE */}

            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor:
                    sensorState === 'ON'
                      ? '#0D9488'
                      : '#F3F4F6',
                },
              ]}
            >

              <Text
                style={[
                  styles.statusBadgeText,
                  {
                    color:
                      sensorState === 'ON'
                        ? '#FFFFFF'
                        : '#6B7280',
                  },
                ]}
              >
                {sensorState ?? '--'}
              </Text>

            </View>

          </View>

        </View>


        {/* ================= SENSOR CONTROL CARD ================= */}

        <View style={styles.card}>

          <Text style={styles.cardTitle}>
            Sensor Control
          </Text>

          <Text style={styles.cardSubtitle}>
            Manually control the level sensor
          </Text>

          <View style={styles.actionButtonsContainer}>

            {/* START SENSOR */}

            <TouchableOpacity
              style={styles.startButton}
              onPress={handleStartSensor}
            >

              <MaterialCommunityIcons
                name="power"
                size={24}
                color="#FFFFFF"
              />

              <Text style={styles.startButtonText}>
                START SENSOR
              </Text>

            </TouchableOpacity>


            {/* STOP SENSOR */}

            <TouchableOpacity
              style={styles.stopButton}
              onPress={handleStopSensor}
            >

              <MaterialCommunityIcons
                name="stop-circle-outline"
                size={24}
                color="#DC2626"
              />

              <Text style={styles.stopButtonText}>
                STOP SENSOR
              </Text>

            </TouchableOpacity>

          </View>

        </View>


        {/* ================= START TIME ================= */}

        {sensorState === 'ON' && startTime && (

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

                {new Date(startTime).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}

              </Text>

            </View>

          </View>

        )}


        {/* ================= END TIME ================= */}

        {sensorState === 'OFF' && endTime && (

          <View style={styles.scheduleRow}>

            <View style={styles.scheduleLabelContainer}>

              <MaterialCommunityIcons
                name="clock-check-outline"
                size={22}
                color="#DC2626"
              />

              <Text style={styles.scheduleLabel}>
                End Time
              </Text>

            </View>

            <View style={styles.timeInputBox}>

              <Text style={styles.timeInputText}>

                {new Date(endTime).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}

              </Text>

            </View>

          </View>

        )}


        {/* ================= DURATION ================= */}

        {sensorState === 'OFF' && duration !== null && (

          <View style={styles.scheduleRow}>

            <View style={styles.scheduleLabelContainer}>

              <MaterialCommunityIcons
                name="timer-outline"
                size={22}
                color="#0D9488"
              />

              <Text style={styles.scheduleLabel}>
                Duration
              </Text>

            </View>

            <View style={styles.timeInputBox}>

              <Text style={styles.timeInputText}>
                {Math.floor(duration / 60)} min {duration % 60} sec
              </Text>

            </View>

          </View>

        )}


        {/* ================= DETECTION LOG ================= */}

        <View style={styles.card}>

          <View style={styles.logHeader}>

            <Text style={styles.cardTitle}>
              Detection Log
            </Text>

            <TouchableOpacity
              style={styles.viewAllRow}
              onPress={() => fetchSensorLogs()}
            >

              <Text style={styles.viewAllText}>
                Refresh
              </Text>

              <MaterialCommunityIcons
                name="refresh"
                size={20}
                color="#0D9488"
              />

            </TouchableOpacity>

          </View>


          {/* ================= NO LOGS ================= */}

          {sensorLogs.length === 0 && (

            <View style={styles.emptyLogContainer}>

              <MaterialCommunityIcons
                name="history"
                size={28}
                color="#9CA3AF"
              />

              <Text style={styles.emptyLogText}>
                No detection logs found
              </Text>

            </View>

          )}


          {/* ================= DYNAMIC LOGS ================= */}

          {sensorLogs.map((log, index) => {

            const isStarted = log.action === 'ON';

            const logTime = isStarted
              ? log.started_at
              : log.ended_at;

            return (

              <React.Fragment key={log.id}>

                <View style={styles.logRow}>

                  <View style={{ flex: 1 }}>

                    <Text style={styles.logTime}>
                      {formatDateTime(
                        logTime ?? log.created_at ?? ''
                      )}
                    </Text>

                    <Text style={styles.logStage}>
                      Screening Level Sensor
                    </Text>

                  </View>

                  <View style={styles.logStatusContainer}>

                    <Text
                      style={[
                        styles.logStatusText,
                        {
                          color: isStarted
                            ? '#10B981'
                            : '#6B7280',
                        },
                      ]}
                    >
                      {isStarted
                        ? 'Monitoring Started'
                        : 'Monitoring Stopped'}
                    </Text>

                    <View
                      style={[
                        styles.logStatusDot,
                        {
                          backgroundColor: isStarted
                            ? '#10B981'
                            : '#6B7280',
                        },
                      ]}
                    />

                  </View>

                </View>


                {/* DURATION FOR OFF LOG */}

                {!isStarted &&
                  log.duration_seconds != null && (

                    <Text style={styles.logDuration}>

                      Duration:{' '}

                      {Math.floor(
                        log.duration_seconds / 60
                      )}{' '}

                      min{' '}

                      {log.duration_seconds % 60}{' '}

                      sec

                    </Text>

                  )}


                {/* DIVIDER */}

                {index < sensorLogs.length - 1 && (

                  <View style={styles.logDivider} />

                )}

              </React.Fragment>

            );
          })}

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

/* ========================================================= */
/* STYLES */
/* ========================================================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },

  /* ================= HEADER ================= */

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

  /* ================= SCROLL ================= */

  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },

  /* ================= CARD ================= */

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

  /* ================= SENSOR STATUS ================= */

  statusCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  sensorLargeIcon: {
    width: 50,
    height: 50,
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
    marginRight: 6,
  },

  statusTextGreen: {
    fontSize: 14,
    fontWeight: '500',
  },

  statusSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },

  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },

  statusBadgeText: {
    fontSize: 13,
    fontWeight: '600',
  },

  /* ================= TABS ================= */

  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 16,
    overflow: 'hidden',
  },

  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  tabButtonActive: {
    backgroundColor: '#0D9488',
  },

  tabButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },

  tabButtonTextActive: {
    color: '#FFFFFF',
  },

  /* ================= LOG ================= */

  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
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

  /* ================= SENSOR CONTROL ================= */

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
  fontSize: 13,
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
  fontSize: 13,
  marginLeft: 6,
},

/* ================= TIME ROWS ================= */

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
});
