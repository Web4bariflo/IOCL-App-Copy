import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { turnOnMixTankMotor, turnOffMixTankMotor, getEquipmentManualLogs } from '../../../api/mixingTankApi';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function StepperMotorScreen() {
  const router = useRouter();
  const [motorRunning, setMotorRunning] = useState(false);
  const [motorStartTime, setMotorStartTime] = useState<string | null>(null);
  const [motorEndTime, setMotorEndTime] = useState<string | null>(null);
  const [motorLogs, setMotorLogs] = useState<any[]>([]);
  const [motorDuration, setMotorDuration] = useState<number | null>(null);
  const [voltage, setVoltage] = useState('');
  const [minutes, setMinutes] = useState('');
  const [seconds, setSeconds] = useState('');
  const [motorStatus, setMotorStatus] = useState('UNKNOWN');
  const [isStarting, setIsStarting] = useState(false);
  const [executionId, setExecutionId] = useState<number | null>(null);
  const [isStopping, setIsStopping] = useState(false);
  const [currentState, setCurrentState] =
    useState<'ON' | 'OFF' | null>(null);
  // const [rpm, setRpm] = useState(120);

  // const increaseRpm = () => setRpm(prev => prev + 10);
  // const decreaseRpm = () => setRpm(prev => (prev > 10 ? prev - 10 : 10));

  const fetchMotorLogs = async () => {
    try {
      const storedStageId = await AsyncStorage.getItem(
        'mixingTankStageId'
      );

      const storedMotorIds = await AsyncStorage.getItem(
        'mixingTankMotorIds'
      );

      if (!storedStageId) {
        console.log('Mixing Tank Stage ID not found');
        return;
      }

      if (!storedMotorIds) {
        console.log('Mixing Tank Motor IDs not found');
        return;
      }

      const stageId = Number(storedStageId);
      const motorIds = JSON.parse(storedMotorIds);

      const equipmentId = motorIds[0];

      console.log('Fetching Motor Logs');
      console.log('Stage ID:', stageId);
      console.log('Motor ID:', equipmentId);

      const response = await getEquipmentManualLogs(
        equipmentId,
        stageId
      );

      // if (response.success) {
      //   setMotorLogs(response.data.slice(0, 3));
      // }
      if (response.success) {
        setMotorLogs(response.data.slice(0, 3));

        if (
          response.current_state === 'ON' ||
          response.current_state === 'OFF'
        ) {
          setCurrentState(response.current_state);
        } else {
          setCurrentState(null);
        }

        console.log('Motor Current State:', response.current_state);
      } else {
        setCurrentState(null);
      }
    } catch (error) {
      console.log('Failed to fetch motor logs:', error);
    }
  };

  // useEffect(() => {
  //   fetchMotorLogs();
  // }, []);

  useEffect(() => {
    fetchMotorLogs();

    const interval = setInterval(() => {
      fetchMotorLogs();
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // const handleStartMotor = async () => {
  //   try {
  //     const storedStageId = await AsyncStorage.getItem(
  //       'mixingTankStageId'
  //     );

  //     const storedMotorIds = await AsyncStorage.getItem(
  //       'mixingTankMotorIds'
  //     );

  //     if (!storedStageId) {
  //       console.log('Mixing Tank Stage ID not found');
  //       return;
  //     }

  //     if (!storedMotorIds) {
  //       console.log('Mixing Tank Motor IDs not found');
  //       return;
  //     }

  //     const stageId = Number(storedStageId);

  //     const motorIds = JSON.parse(storedMotorIds);

  //     // If this screen is for the first motor
  //     const equipmentId = motorIds[0];

  //     console.log('Stage ID:', stageId);
  //     console.log('Motor ID:', equipmentId);

  //     const response = await turnOnMixTankMotor(
  //       equipmentId,
  //       stageId
  //     );

  //     if (response.success) {
  //       setMotorRunning(true);

  //       const startTime = new Date(
  //         response.data.started_at
  //       ).toLocaleTimeString([], {
  //         hour: '2-digit',
  //         minute: '2-digit',
  //       });

  //       setMotorStartTime(startTime);

  //       // Clear previous stop information
  //       setMotorEndTime(null);
  //       setMotorDuration(null);

  //       fetchMotorLogs();
  //     }
  //   } catch (error) {
  //     console.log('Failed to start motor:', error);
  //   }
  // };

  const handleStartMotor = async () => {
    if (isStarting || motorStatus === 'ENABLE_PENDING') {
      return;
    }

    // Convert input values into numbers
    const voltageValue = Number(voltage);
    const minutesValue = Number(minutes);
    const secondsValue = Number(seconds);

    // Convert duration into total seconds
    const totalSeconds =
      minutesValue * 60 + secondsValue;

    // Validate voltage
    if (
      !voltage.trim() ||
      !Number.isFinite(voltageValue) ||
      voltageValue <= 0
    ) {
      Alert.alert(
        'Invalid Voltage',
        'Please enter a valid voltage.'
      );
      return;
    }

    // Validate duration
    if (
      !Number.isInteger(minutesValue) ||
      !Number.isInteger(secondsValue) ||
      minutesValue < 0 ||
      secondsValue < 0 ||
      secondsValue > 59 ||
      !Number.isSafeInteger(totalSeconds) ||
      totalSeconds <= 0
    ) {
      Alert.alert(
        'Invalid Duration',
        'Please enter a valid duration. Seconds must be between 0 and 59.'
      );
      return;
    }

    try {
      setIsStarting(true);

      const storedStageId = await AsyncStorage.getItem(
        'mixingTankStageId'
      );

      const storedMotorIds = await AsyncStorage.getItem(
        'mixingTankMotorIds'
      );

      if (!storedStageId) {
        console.log('Mixing Tank Stage ID not found');
        return;
      }

      if (!storedMotorIds) {
        console.log('Mixing Tank Motor IDs not found');
        return;
      }

      const stageId = Number(storedStageId);

      const motorIds = JSON.parse(storedMotorIds);

      const equipmentId = motorIds[0];

      if (
        !Number.isInteger(equipmentId) ||
        equipmentId <= 0 ||
        !Number.isInteger(stageId) ||
        stageId <= 0
      ) {
        console.log('Invalid Equipment ID or Stage ID');
        return;
      }

      console.log('Stage ID:', stageId);
      console.log('Motor ID:', equipmentId);
      console.log('Voltage:', voltageValue);
      console.log('Duration in Seconds:', totalSeconds);

      // Call START MOTOR API
      const response = await turnOnMixTankMotor(
        equipmentId,
        stageId,
        voltageValue,
        totalSeconds
      );

      if (response.success) {
        setExecutionId(response.data.execution_id);

        setMotorStatus(response.data.status);

        // Clear previous operation details
        setMotorStartTime(null);
        setMotorEndTime(null);
        setMotorDuration(null);

        console.log(
          'Execution ID:',
          response.data.execution_id
        );

        console.log(
          'Motor Status:',
          response.data.status
        );

        console.log(
          'Motor State:',
          response.data.motor
        );

        fetchMotorLogs();
      } else {
        Alert.alert(
          'Unable to Start Motor',
          response.detail || response.message
        );
      }

    } catch (error: any) {
      console.log(
        'Failed to start motor:',
        error?.response?.data || error
      );

      Alert.alert(
        'Unable to Start Motor',
        error?.response?.data?.detail ||
        error?.response?.data?.message ||
        'Failed to start motor.'
      );

    } finally {
      setIsStarting(false);
    }
  };

  // const handleStopMotor = async () => {
  //   try {
  //     const storedStageId = await AsyncStorage.getItem(
  //       'mixingTankStageId'
  //     );

  //     const storedMotorIds = await AsyncStorage.getItem(
  //       'mixingTankMotorIds'
  //     );

  //     if (!storedStageId) {
  //       console.log('Mixing Tank Stage ID not found');
  //       return;
  //     }

  //     if (!storedMotorIds) {
  //       console.log('Mixing Tank Motor IDs not found');
  //       return;
  //     }

  //     const stageId = Number(storedStageId);
  //     const motorIds = JSON.parse(storedMotorIds);

  //     const equipmentId = motorIds[0];

  //     console.log('Stage ID:', stageId);
  //     console.log('Motor ID:', equipmentId);

  //     const response = await turnOffMixTankMotor(
  //       equipmentId,
  //       stageId
  //     );

  //     if (response.success) {
  //       setMotorRunning(false);

  //       const endTime = new Date(
  //         response.data.ended_at
  //       ).toLocaleTimeString([], {
  //         hour: '2-digit',
  //         minute: '2-digit',
  //       });

  //       // Clear previous start time
  //       setMotorStartTime(null);

  //       setMotorEndTime(endTime);
  //       setMotorDuration(response.data.duration_seconds);

  //       fetchMotorLogs();
  //     }
  //   } catch (error) {
  //     console.log('Failed to stop motor:', error);
  //   }
  // };

  const handleStopMotor = async () => {
    if (isStopping) {
      return;
    }

    try {
      setIsStopping(true);

      const storedStageId = await AsyncStorage.getItem(
        'mixingTankStageId'
      );

      const storedMotorIds = await AsyncStorage.getItem(
        'mixingTankMotorIds'
      );

      if (!storedStageId) {
        console.log('Mixing Tank Stage ID not found');
        return;
      }

      if (!storedMotorIds) {
        console.log('Mixing Tank Motor IDs not found');
        return;
      }

      const stageId = Number(storedStageId);
      const motorIds = JSON.parse(storedMotorIds);

      const equipmentId = motorIds[0];

      if (
        !Number.isInteger(equipmentId) ||
        equipmentId <= 0 ||
        !Number.isInteger(stageId) ||
        stageId <= 0
      ) {
        console.log('Invalid Equipment ID or Stage ID');
        return;
      }

      console.log('Stage ID:', stageId);
      console.log('Motor ID:', equipmentId);

      // Call STOP MOTOR API
      const response = await turnOffMixTankMotor(
        equipmentId,
        stageId
      );

      if (response.success) {
        setExecutionId(response.data.execution_id);

        setMotorStatus(response.data.status);

        console.log(
          'Execution ID:',
          response.data.execution_id
        );

        console.log(
          'Motor Command:',
          response.data.command
        );

        console.log(
          'Motor Status:',
          response.data.status
        );

        fetchMotorLogs();

      } else {
        Alert.alert(
          'Unable to Stop Motor',
          response.detail ||
          response.message ||
          'Failed to stop motor.'
        );
      }

    } catch (error: any) {
      console.log(
        'Failed to stop motor:',
        error?.response?.data || error
      );

      Alert.alert(
        'Unable to Stop Motor',
        error?.response?.data?.detail ||
        error?.response?.data?.message ||
        'Failed to stop motor.'
      );

    } finally {
      setIsStopping(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#1E3A5F" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Stepper Motor</Text>
          <Text style={styles.headerSubtitle}>Manual Control</Text>
        </View>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 30 }}>

        {/* MOTOR STATUS CARD */}
        {/* <View style={styles.card}>
          <View style={styles.motorStatusRow}>
            <Image
              source={require('../../../../assets/images/StepperMotor.png')}
              style={styles.motorImage}
              resizeMode="contain"
            />
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={styles.motorStatusTitle}>Motor Status</Text>
              <View style={styles.statusRow}>
                <View style={[styles.statusDot, { backgroundColor: '#10B981' }]} />
                <Text style={styles.statusReady}>Ready</Text>
              </View>
              <Text style={styles.plcText}>PLC connection active</Text>
            </View>

            <View style={styles.offBadge}>
              <Text style={styles.offText}>OFF</Text>
            </View>
          </View>
        </View> */}

        {/* MOTOR STATUS CARD */}
        <View style={styles.card}>
          <View style={styles.motorStatusRow}>

            <Image
              source={require('../../../../assets/images/StepperMotor.png')}
              style={styles.motorImage}
              resizeMode="contain"
            />

            <View style={{ flex: 1, marginLeft: 14 }}>

              <Text style={styles.motorStatusTitle}>
                Motor Status
              </Text>

              <View style={styles.statusRow}>
                <View
                  style={[
                    styles.statusDot,
                    {
                      backgroundColor:
                        currentState === 'ON'
                          ? '#10B981'
                          : '#9CA3AF',
                    },
                  ]}
                />

                <Text style={styles.statusReady}>
                  {currentState === 'ON'
                    ? 'Running'
                    : currentState === 'OFF'
                      ? 'Ready'
                      : 'Unknown'}
                </Text>
              </View>

            </View>

            <View
              style={[
                styles.offBadge,
                currentState === 'ON' && {
                  backgroundColor: '#D1FAE5',
                },
              ]}
            >
              <Text
                style={[
                  styles.offText,
                  currentState === 'ON' && {
                    color: '#059669',
                  },
                ]}
              >
                {currentState ?? 'UNKNOWN'}
              </Text>
            </View>

          </View>
        </View>

        {/* MANUAL CONTROL */}
        {/* <View style={styles.card}>
          <Text style={styles.sectionTitle}>Manual Control</Text>

          <View style={styles.controlButtons}>
            <TouchableOpacity
              style={styles.startBtn}
              onPress={handleStartMotor}
            >
              <MaterialCommunityIcons name="power" size={20} color="#fff" />
              <Text style={styles.startText}>START MOTOR</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.stopBtn}
              onPress={handleStopMotor}
            >
              <MaterialCommunityIcons name="stop-circle-outline" size={20} color="#EF4444" />
              <Text style={styles.stopText}>STOP MOTOR</Text>
            </TouchableOpacity>
          </View>
        </View> */}

        {/* MANUAL CONTROL */}
        <View style={styles.card}>

          <Text style={styles.sectionTitle}>
            Manual Control
          </Text>

          {/* Voltage Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>
              Voltage (V)
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter voltage"
              placeholderTextColor="#9CA3AF"
              keyboardType="decimal-pad"
              value={voltage}
              onChangeText={setVoltage}
            />
          </View>

          {/* Duration Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>
              Duration
            </Text>

            <View style={styles.durationContainer}>

              {/* Minutes */}
              <View style={styles.durationField}>
                <TextInput
                  style={styles.input}
                  placeholder="00"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="number-pad"
                  value={minutes}
                  onChangeText={setMinutes}
                />

                <Text style={styles.unitText}>
                  Min
                </Text>
              </View>

              {/* Seconds */}
              <View style={styles.durationField}>
                <TextInput
                  style={styles.input}
                  placeholder="00"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="number-pad"
                  value={seconds}
                  onChangeText={setSeconds}
                  maxLength={2}
                />

                <Text style={styles.unitText}>
                  Sec
                </Text>
              </View>

            </View>
          </View>

          {/* START and STOP Buttons */}
          {/* START and STOP Buttons */}
          <View style={styles.controlButtons}>

            {/* START MOTOR */}
            <TouchableOpacity
              style={styles.startBtn}
              onPress={handleStartMotor}
            >
              <MaterialCommunityIcons
                name="power"
                size={20}
                color="#fff"
              />

              <Text style={styles.startText}>
                START MOTOR
              </Text>
            </TouchableOpacity>

            {/* STOP MOTOR */}
            <TouchableOpacity
              style={styles.stopBtn}
              onPress={handleStopMotor}
            >
              <MaterialCommunityIcons
                name="stop-circle-outline"
                size={20}
                color="#EF4444"
              />

              <Text style={styles.stopText}>
                STOP MOTOR
              </Text>
            </TouchableOpacity>

          </View>

        </View>

        {/* OPERATING SCHEDULE */}

        {(motorStartTime || motorEndTime) && (

          <View style={styles.card}>

            <Text style={styles.sectionTitle}>
              {motorRunning ? 'Motor Running' : 'Motor Stopped'}
            </Text>

            <Text style={styles.sectionDesc}>
              Motor operation details
            </Text>

            {/* After START MOTOR */}
            {motorRunning && motorStartTime && (

              <View style={styles.scheduleRow}>

                <View style={styles.scheduleLeft}>
                  <MaterialCommunityIcons
                    name="clock-outline"
                    size={20}
                    color="#3B82F6"
                  />

                  <Text style={styles.scheduleLabel}>
                    Start Time
                  </Text>
                </View>

                <View style={styles.timeBox}>
                  <Text style={styles.timeText}>
                    {motorStartTime}
                  </Text>
                </View>

              </View>

            )}

            {/* After STOP MOTOR */}
            {!motorRunning && motorEndTime && (

              <>

                {/* End Time */}
                <View style={styles.scheduleRow}>

                  <View style={styles.scheduleLeft}>
                    <MaterialCommunityIcons
                      name="clock-outline"
                      size={20}
                      color="#3B82F6"
                    />

                    <Text style={styles.scheduleLabel}>
                      End Time
                    </Text>
                  </View>

                  <View style={styles.timeBox}>
                    <Text style={styles.timeText}>
                      {motorEndTime}
                    </Text>
                  </View>

                </View>

                {/* Running Time */}
                <View style={styles.scheduleRow}>

                  <View style={styles.scheduleLeft}>
                    <MaterialCommunityIcons
                      name="timer-outline"
                      size={20}
                      color="#3B82F6"
                    />

                    <Text style={styles.scheduleLabel}>
                      Running Time
                    </Text>
                  </View>

                  <View style={styles.timeBox}>
                    <Text style={styles.timeText}>
                      {motorDuration !== null
                        ? `${Math.floor(motorDuration / 60)} min ${motorDuration % 60} sec`
                        : '--'}
                    </Text>
                  </View>

                </View>

              </>

            )}

          </View>

        )}

        {/* OPERATION LOG */}
        <View style={styles.card}>
          <View style={styles.logHeader}>
            <Text style={styles.sectionTitle}>Operation Log</Text>
            <Text style={styles.viewAll}>View All ›</Text>
          </View>

          {motorLogs.map((log) => (
            <LogItem
              key={log.id}
              time={new Date(log.created_at).toLocaleString([], {
                day: '2-digit',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
              })}
              message={`Motor ${log.action === 'ON' ? 'Started' : 'Stopped'}`}
              active={log.action === 'ON'}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ================= COMPONENTS ================= */

function LogItem({ time, message, active }: any) {
  return (
    <View style={styles.logItem}>
      <Text style={styles.logTime}>{time}</Text>
      <View style={styles.logRight}>
        <Text style={styles.logMessage}>{message}</Text>
        <View
          style={[
            styles.logDot,
            { backgroundColor: active ? '#10B981' : '#9CA3AF' },
          ]}
        />
      </View>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  backBtn: {
    padding: 4,
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E3A5F',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  motorStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  motorImage: {
    width: 56,
    height: 56,
  },
  motorStatusTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusReady: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '500',
  },
  plcText: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  offBadge: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
  },
  offText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  sectionDesc: {
    fontSize: 13,
    color: '#9CA3AF',
    marginBottom: 16,
  },
  controlButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  startBtn: {
    flex: 1,
    backgroundColor: '#0D9488',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 10,
    gap: 8,
  },
  startText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  stopBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#EF4444',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 10,
    gap: 8,
  },
  stopText: {
    color: '#EF4444',
    fontWeight: '700',
    fontSize: 14,
  },
  scheduleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  scheduleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  scheduleLabel: {
    fontSize: 15,
    color: '#374151',
  },
  timeBox: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  timeText: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '500',
  },
  rpmControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  rpmBtn: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rpmBtnText: {
    fontSize: 20,
    color: '#374151',
    fontWeight: '500',
  },
  rpmValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginHorizontal: 8,
    minWidth: 70,
    textAlign: 'center',
  },
  saveBtn: {
    backgroundColor: '#0D9488',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  saveText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  viewAll: {
    fontSize: 13,
    color: '#3B82F6',
  },
  logItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  logTime: {
    fontSize: 13,
    color: '#6B7280',
  },
  logRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logMessage: {
    fontSize: 14,
    color: '#374151',
  },
  logDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  inputContainer: {
    marginTop: 16,
    marginBottom: 8,
  },

  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 15,
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },

  durationContainer: {
    flexDirection: 'row',
    gap: 12,
  },

  durationField: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  unitText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
});