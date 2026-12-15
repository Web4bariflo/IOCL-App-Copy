import React, { useCallback, useState, useRef } from 'react';

import {

  View,

  Text,

  StyleSheet,

  ScrollView,

  TouchableOpacity,

  Image,

  Switch,
  Alert,

} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import { router } from 'expo-router';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { useFocusEffect } from '@react-navigation/native';

import {

  getSensors,
  getEquipmentManualLogs,
  turnOnLevelSensor,
  turnOffLevelSensor,
} from '../../../../../api/inletApi';


export default function ContactorSensorScreen() {

  // const [sensors, setSensors] = useState<any[]>([]);
  // const [activeSensorCount, setActiveSensorCount] = useState(0);
  const [detectionLogs, setDetectionLogs] = useState<any[]>([]);
  const [logsLoading, setLogsLoading] = useState(false);
  const [logsError, setLogsError] = useState<string | null>(null);
  const [startTime, setStartTime] = useState<string | null>(null);
  const [endTime, setEndTime] = useState<string | null>(null);
  const [duration, setDuration] = useState<number | null>(null);
  const [isSensorControlEnabled, setIsSensorControlEnabled] = useState(false);
  const [sensorState, setSensorState] = useState<'ON' | 'OFF'>('OFF');
  const isStarting = useRef(false);


  // SENSOR ON
  const handleSensorOn = async () => {
    try {
      const levelSensorId = await AsyncStorage.getItem('levelSensorId');
      const stageId = await AsyncStorage.getItem('selectedStageId');

      if (!levelSensorId || !stageId) {
        console.log('Level Sensor ID or Stage ID not found.');
        return;
      }

      console.log('Level Sensor ID:', levelSensorId);
      console.log('Stage ID:', stageId);

      const response = await turnOnLevelSensor(
        Number(levelSensorId),
        Number(stageId)
      );

      console.log('Level Sensor ON Response:', response);

      if (
        response?.success &&
        response?.data?.current_state === 'ON'
      ) {
        // Update sensor state
        setSensorState(response.data.current_state);

        // Show Start Time
        setStartTime(response.data.started_at ?? null);

        // Hide End Time
        setEndTime(null);

        // Hide Duration
        setDuration(null);

        // Refresh Detection Logs
        await fetchDetectionLogs();
      }

    } catch (error: any) {
      console.log(
        'Level Sensor ON Error:',
        error.response?.data || error.message
      );
    }
  };


  // SENSOR OFF
  const handleSensorOff = async () => {
    try {
      const levelSensorId = await AsyncStorage.getItem('levelSensorId');
      const stageId = await AsyncStorage.getItem('selectedStageId');

      if (!levelSensorId || !stageId) {
        console.log('Level Sensor ID or Stage ID not found.');
        return;
      }

      console.log('Level Sensor ID:', levelSensorId);
      console.log('Stage ID:', stageId);

      const response = await turnOffLevelSensor(
        Number(levelSensorId),
        Number(stageId)
      );

      console.log('Level Sensor OFF Response:', response);

      if (
        response?.success &&
        response?.data?.current_state === 'OFF'
      ) {
        // Update sensor state
        setSensorState(response.data.current_state);

        // Hide Start Time
        setStartTime(null);

        // Show End Time
        setEndTime(response.data.ended_at ?? null);

        // Show Duration
        setDuration(response.data.duration_seconds ?? null);

        // Refresh Detection Logs
        await fetchDetectionLogs();
      }

    } catch (error: any) {
      console.log(
        'Level Sensor OFF Error:',
        error.response?.data || error.message
      );
    }
  };

  const fetchDetectionLogs = async () => {
    try {
      setLogsLoading(true);
      setLogsError(null);

      const stageId = await AsyncStorage.getItem('selectedStageId');
      const levelSensorId = await AsyncStorage.getItem('levelSensorId');

      if (!stageId || !levelSensorId) {
        console.log('Level Sensor ID or Stage ID not found');
        setDetectionLogs([]);
        return;
      }

      console.log('Level Sensor ID:', levelSensorId);

      const response = await getEquipmentManualLogs(
        Number(levelSensorId),
        Number(stageId)
      );

      console.log('Detection Logs Response:', response);

      if (response?.success && Array.isArray(response?.data)) {
        const allLogs = [...response.data]
          .sort(
            (a: any, b: any) =>
              new Date(b.created_at).getTime() -
              new Date(a.created_at).getTime()
          )
          .slice(0, 5);

        setDetectionLogs(allLogs);
      } else {
        setDetectionLogs([]);
      }
    } catch (error: any) {
      console.error('Failed to fetch detection logs:', error);
      setDetectionLogs([]);
      setLogsError('Unable to load detection logs');
    } finally {
      setLogsLoading(false);
    }
  };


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

  // useFocusEffect(
  //   useCallback(() => {
  //     const loadSensors = async () => {
  //       try {
  //         const stageId = await AsyncStorage.getItem('selectedStageId');

  //         if (!stageId) {
  //           console.log('Stage ID not found');
  //           return;
  //         }

  //         const response = await getSensors(Number(stageId));

  //         console.log(
  //           'Sensors API Response:',
  //           JSON.stringify(response, null, 2)
  //         );

  //         const sensorData = response?.sensors || [];

  //         setSensors(sensorData);

  //         const onlineSensorCount = sensorData.filter(
  //           (sensor: any) => sensor.current_state === 'ON'
  //         ).length;

  //         setActiveSensorCount(onlineSensorCount);

  //         console.log('Online Sensors:', onlineSensorCount);
  //       } catch (error) {
  //         console.error('Error fetching sensors:', error);
  //       }
  //     };

  //     loadSensors();
  //     fetchDetectionLogs();
  //   }, [])
  // );

  useFocusEffect(
    useCallback(() => {
      fetchDetectionLogs();
    }, [])
  );






  return (

    <SafeAreaView style={styles.container}>


      {/* ================= HEADER ================= */}

      <View style={styles.header}>

        <TouchableOpacity

          style={styles.backButton}

          onPress={() => router.navigate('/inlet/wastewater/settings')}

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


        {/* Empty space for alignment */}

        <View style={styles.backButton} />

      </View>


      <View style={styles.headerBorder} />


      <ScrollView contentContainerStyle={styles.scrollContent}>


        {/* ================= SENSOR STATUS CARD ================= */}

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

              {/* Running / Ready Status */}

              <View style={styles.statusRow}>
                <View
                  style={[
                    styles.statusDotGreen,
                    {
                      backgroundColor:
                        sensorState === 'ON' ? '#10B981' : '#9CA3AF',
                    },
                  ]}
                />

                <Text
                  style={[
                    styles.statusTextGreen,
                    {
                      color:
                        sensorState === 'ON' ? '#10B981' : '#6B7280',
                    },
                  ]}
                >
                  {sensorState === 'ON' ? 'Running' : 'Ready'}
                </Text>
              </View>
            </View>

            {/* ON / OFF Badge */}

            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor:
                    sensorState === 'ON' ? '#0D9488' : '#F3F4F6',
                },
              ]}
            >
              <Text
                style={[
                  styles.statusBadgeText,
                  {
                    color:
                      sensorState === 'ON' ? '#FFFFFF' : '#6B7280',
                  },
                ]}
              >
                {sensorState}
              </Text>
            </View>

          </View>
        </View>

        {/* ================= SENSOR CONTROL CARD ================= */}

        {/* <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Sensor Control
          </Text>

          <Text style={styles.cardSubtitle}>
            Manually control the contactless sensor
          </Text>

          <View style={styles.sensorControlContainer}>
            <TouchableOpacity
              style={styles.startButton}
              onPress={handleSensorOn}
            >
              <MaterialCommunityIcons
                name="play"
                size={20}
                color="#FFFFFF"
              />
              <Text style={styles.sensorButtonText}>
                SENSOR ON
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.stopButton}
              onPress={handleSensorOff}
            >
              <MaterialCommunityIcons
                name="stop"
                size={20}
                color="#FFFFFF"
              />

              <Text style={styles.sensorButtonText}>
                SENSOR OFF
              </Text>
            </TouchableOpacity>
          </View>
        </View> */}


        {/* ================= SENSOR CONTROL CARD ================= */}

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Sensor Control
          </Text>

          <Text style={styles.cardSubtitle}>
            Manually control the contactless sensor
          </Text>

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
              Enable Sensor Control
            </Text>

            <Switch
              value={isSensorControlEnabled}
              onValueChange={setIsSensorControlEnabled}
              trackColor={{ false: '#D1D5DB', true: '#0D9488' }}
              thumbColor="#FFFFFF"
            />
          </View>

          {/* Sensor ON / OFF Buttons */}
          <View
            style={[
              styles.sensorControlContainer,
              !isSensorControlEnabled && { opacity: 0.4 },
            ]}
          >
            <TouchableOpacity
              style={styles.startButton}
              onPress={handleSensorOn}
              disabled={!isSensorControlEnabled}
            >
              <MaterialCommunityIcons
                name="play"
                size={20}
                color="#FFFFFF"
              />

              <Text style={styles.sensorButtonText}>
                SENSOR ON
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.stopButton}
              onPress={handleSensorOff}
              disabled={!isSensorControlEnabled}
            >
              <MaterialCommunityIcons
                name="stop"
                size={20}
                color="#FFFFFF"
              />

              <Text style={styles.sensorButtonText}>
                SENSOR OFF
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

          <Text style={styles.cardTitle}>
            Detection Log
          </Text>

          {/* Loading */}
          {logsLoading && (
            <View style={styles.emptyLogContainer}>
              <Text style={styles.emptyLogText}>
                Loading detection logs...
              </Text>
            </View>
          )}

          {/* Error */}
          {!logsLoading && logsError && (
            <View style={styles.emptyLogContainer}>
              <Text style={styles.errorLogText}>
                {logsError}
              </Text>
            </View>
          )}

          {/* No Logs */}
          {!logsLoading &&
            !logsError &&
            detectionLogs.length === 0 && (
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

          {/* Detection Log Table */}
          {!logsLoading &&
            !logsError &&
            detectionLogs.length > 0 && (

              <ScrollView horizontal showsHorizontalScrollIndicator={true}>

                <View>

                  {/* Table Header */}
                  <View style={styles.tableHeader}>

                    <Text style={styles.tableHeaderText}>
                      Start Time
                    </Text>

                    <Text style={styles.tableHeaderText}>
                      End Time
                    </Text>

                    <Text style={styles.tableHeaderText}>
                      Duration
                    </Text>

                    <Text style={styles.tableHeaderText}>
                      Action
                    </Text>

                  </View>

                  {/* Table Rows */}
                  {detectionLogs.map((log: any) => {

                    const startTime = log.started_at;
                    const endTime = log.ended_at;

                    const duration =
                      log.duration_seconds !== null &&
                        log.duration_seconds !== undefined
                        ? `${Math.floor(log.duration_seconds / 60)} min ${log.duration_seconds % 60
                        } sec`
                        : '--';

                    return (

                      <View
                        key={log.id}
                        style={styles.tableRow}
                      >

                        <Text style={styles.tableCell}>
                          {formatDateTime(startTime)}
                        </Text>

                        <Text style={styles.tableCell}>
                          {formatDateTime(endTime)}
                        </Text>

                        <Text style={styles.tableCell}>
                          {duration}
                        </Text>

                        <View style={styles.tableCellAction}>
                          <TouchableOpacity
                            style={styles.setButton}
                            onPress={() => {
                              console.log('Selected Log ID:', log.id);
                            }}
                          >
                            <Text style={styles.setButtonText}>
                              Set
                            </Text>
                          </TouchableOpacity>
                        </View>

                      </View>

                    );

                  })}

                </View>

              </ScrollView>

            )}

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



  /* ================= POWER CONTROL ================= */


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


  powerButton: {

    height: 48,

    backgroundColor: '#DC2626',

    borderRadius: 8,

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'center',

  },


  powerButtonOn: {

    backgroundColor: '#0D9488',

  },


  powerButtonText: {

    color: '#FFFFFF',

    fontSize: 14,

    fontWeight: '700',

    marginLeft: 8,

  },


  /* ================= LOG ================= */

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

  /* ================= DETECTION LOG TABLE ================= */

  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 6,
    paddingVertical: 12,
    alignItems: 'center',
  },

  tableHeaderText: {
    width: 110,
    fontSize: 12,
    fontWeight: '700',
    color: '#374151',
    textAlign: 'center',
  },

  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingVertical: 12,
  },

  tableCell: {
    width: 110,
    fontSize: 12,
    color: '#4B5563',
    textAlign: 'center',
  },

  tableCellAction: {
    width: 110,
    alignItems: 'center',
    justifyContent: 'center',
  },

  setButton: {
    backgroundColor: '#0D9488',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 6,
  },

  setButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },

  sensorControlContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },

  startButton: {
    flex: 1,
    height: 46,
    backgroundColor: '#0D9488',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  stopButton: {
    flex: 1,
    height: 46,
    backgroundColor: '#DC2626',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  sensorButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },

  scheduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    marginBottom: 8,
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