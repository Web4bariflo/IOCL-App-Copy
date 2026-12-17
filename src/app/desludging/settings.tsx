import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
  getTreatmentStages,
  mergeStageDuration,
} from '../../api/coagulantApi';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen() {
  // =========================
  // GENERAL SETTINGS
  // =========================

  const [operatingMode, setOperatingMode] =
    useState<'AUTO' | 'MANUAL'>('MANUAL');

  const [notifications, setNotifications] = useState(true);

  // =========================
  // EQUIPMENT STATES
  // =========================

  const [motorEquipments, setMotorEquipments] = useState<any[]>([]);
  const [solenoidEquipments, setSolenoidEquipments] = useState<any[]>([]);
  const [levelSensorEquipments, setLevelSensorEquipments] = useState<any[]>([]);
  const [inletPumpEquipments, setInletPumpEquipments] = useState<any[]>([]);
  const [compressorEquipments, setCompressorEquipments] = useState<any[]>([]);

  // =========================
  // EQUIPMENT INFORMATION
  // =========================

  const [solenoidCount, setSolenoidCount] = useState(0);
  const [levelSensorCount, setLevelSensorCount] = useState(0);
  const [inletPumpCount, setInletPumpCount] = useState(0);
  const [motorCount, setMotorCount] = useState(0);

  const [solenoidTypeName, setSolenoidTypeName] = useState('');
  const [levelSensorTypeName, setLevelSensorTypeName] = useState('');
  const [inletPumpTypeName, setInletPumpTypeName] = useState('');

  const [compressorCount, setCompressorCount] = useState(0);
  const [compressorTypeName, setCompressorTypeName] = useState('');

  // =========================
  // MERGE
  // =========================

  const [merging, setMerging] = useState(false);

  // =========================================================
  // HANDLE MERGE
  // =========================================================

  const handleMerge = async () => {
    try {
      setMerging(true);

      // Get Desludging Stage ID
      const stageId = await AsyncStorage.getItem(
        'desludgingStageId'
      );

      console.log(
        'Desludging Stage ID:',
        stageId
      );

      if (!stageId) {
        console.log(
          'Desludging Stage ID not found'
        );
        return;
      }

      // Call Merge Duration API
      const response = await mergeStageDuration(
        Number(stageId)
      );

      console.log(
        'Desludging Merge Duration Response:',
        JSON.stringify(response, null, 2)
      );

      if (response?.success) {
        console.log(
          'Desludging equipment durations merged successfully'
        );

        console.log(
          'Merged Equipment Count:',
          response.count
        );

        console.log(
          'Merged Equipment Data:',
          response.data
        );
      }
    } catch (error: any) {
      console.error(
        'Desludging Merge Duration Failed:',
        error?.response?.data || error?.message
      );
    } finally {
      setMerging(false);
    }
  };

  // =========================================================
  // MODE SELECTION
  // =========================================================

  const handleModeSelect = (
    mode: 'AUTO' | 'MANUAL'
  ) => {
    setOperatingMode(mode);

    if (mode === 'AUTO') {
      router.push('/desludging/auto');
    } else {
      router.push('/desludging/settings');
    }
  };

  // =========================================================
  // FETCH DESLUDGING EQUIPMENTS
  // =========================================================

  const fetchEquipments = async () => {
    try {
      // Get Desludging Stage ID
      const desludgingStageId =
        await AsyncStorage.getItem(
          'desludgingStageId'
        );

      console.log(
        'Desludging Stage ID:',
        desludgingStageId
      );

      // Check stage ID
      if (!desludgingStageId) {
        console.error(
          'Desludging stage ID not found'
        );
        return;
      }

      // =====================================================
      // CALL API USING DESLUDGING STAGE ID
      // =====================================================

      const response = await getTreatmentStages(
        Number(desludgingStageId)
      );

      console.log(
        'Desludging Equipment API Response:',
        JSON.stringify(response, null, 2)
      );

      if (!response?.success) {
        console.error(
          'Desludging Equipment API failed'
        );
        return;
      }

      const equipmentTypes =
        response.data?.equipment_types || [];

      console.log(
        'Desludging Equipment Types:',
        JSON.stringify(
          equipmentTypes,
          null,
          2
        )
      );

      // =====================================================
      // FIND MOTOR
      // =====================================================

      const motorType =
        equipmentTypes.find(
          (item: any) =>
            item.equipment_type?.name === 'Motor'
        );

      // =====================================================
      // FIND SOLENOID VALVES
      // =====================================================

      const solenoidType =
        equipmentTypes.find(
          (item: any) =>
            item.equipment_type?.name ===
            'Solenoid Valves'
        );

      // =====================================================
      // FIND LEVEL SENSOR
      // =====================================================

      const levelSensorType = equipmentTypes.find(
        (item: any) =>
          item.equipment_type?.name === 'Level Sensor'
      );

      // =====================================================
      // FIND INLET PUMP
      // =====================================================

      const inletPumpType = equipmentTypes.find(
        (item: any) =>
          item.equipment_type?.name === 'Inlet Pump'
      );

      // =====================================================
      // FIND COMPRESSOR
      // =====================================================

      const compressorType = equipmentTypes.find(
        (item: any) =>
          item.equipment_type?.name?.toLowerCase() === 'compressor'
      );

      // =====================================================
      // MOTOR
      // =====================================================

      setMotorEquipments(
        motorType?.equipments || []
      );

      setMotorCount(
        motorType?.count || 0
      );

      // Store Motor ID
      if (motorType?.equipments?.length > 0) {
        await AsyncStorage.setItem(
          'desludgingMotorId',
          String(motorType.equipments[0].id)
        );

        console.log(
          'Desludging Motor ID:',
          motorType.equipments[0].id
        );
      }
      // =====================================================
      // SOLENOID
      // =====================================================

      setSolenoidTypeName(
        solenoidType?.equipment_type?.name ||
        ''
      );

      setSolenoidEquipments(
        solenoidType?.equipments || []
      );

      setSolenoidCount(
        solenoidType?.count || 0
      );

      // Store Solenoid ID
      if (
        solenoidType?.equipments?.length > 0
      ) {
        await AsyncStorage.setItem(
          'desludgingSolenoidId',
          String(
            solenoidType.equipments[0].id
          )
        );

        console.log(
          'Desludging Solenoid ID:',
          solenoidType.equipments[0].id
        );
      }

      // =====================================================
      // LEVEL SENSOR
      // =====================================================

      setLevelSensorTypeName(
        levelSensorType?.equipment_type?.name || ''
      );

      setLevelSensorEquipments(
        levelSensorType?.equipments || []
      );

      setLevelSensorCount(
        levelSensorType?.count || 0
      );

      // Store Level Sensor Equipment IDs
      if (levelSensorType?.equipments?.length > 0) {
        const sensorIds = levelSensorType.equipments.map(
          (equipment: any) => equipment.id
        );

        await AsyncStorage.setItem(
          'desludgingLevelSensorIds',
          JSON.stringify(sensorIds)
        );

        console.log(
          'Desludging Level Sensor IDs:',
          sensorIds
        );
      } else {
        await AsyncStorage.removeItem(
          'desludgingLevelSensorIds'
        );
      }

      // Remove old Contactor Sensor ID
      await AsyncStorage.removeItem(
        'desludgingContactorSensorId'
      );

      // =====================================================
      // INLET PUMP
      // =====================================================

      setInletPumpTypeName(
        inletPumpType?.equipment_type?.name ||
        ''
      );

      setInletPumpEquipments(
        inletPumpType?.equipments || []
      );

      setInletPumpCount(
        inletPumpType?.count || 0
      );

      // Store Inlet Pump ID
      if (
        inletPumpType?.equipments?.length > 0
      ) {
        await AsyncStorage.setItem(
          'desludgingInletPumpId',
          String(
            inletPumpType.equipments[0].id
          )
        );

        console.log(
          'Desludging Inlet Pump ID:',
          inletPumpType.equipments[0].id
        );
      }

      // =====================================================
      // COMPRESSOR
      // =====================================================

      setCompressorTypeName(
        compressorType?.equipment_type?.name || ''
      );

      setCompressorEquipments(
        compressorType?.equipments || []
      );

      setCompressorCount(
        compressorType?.count || 0
      );

      // Store Compressor Equipment ID
      if (compressorType?.equipments?.length > 0) {
        await AsyncStorage.setItem(
          'desludgingCompressorId',
          String(compressorType.equipments[0].id)
        );

        console.log(
          'Desludging Compressor ID:',
          compressorType.equipments[0].id
        );
      } else {
        await AsyncStorage.removeItem(
          'desludgingCompressorId'
        );
      }

    } catch (error) {
      console.error(
        'Failed to fetch Desludging equipment:',
        error
      );
    }
  };

  // =========================================================
  // LOAD DATA
  // =========================================================

  useEffect(() => {
    fetchEquipments();
  }, []);

  // =========================================================
  // UI
  // =========================================================

  return (
    <SafeAreaView style={styles.container}>

      {/* ================= HEADER ================= */}

      <View style={styles.header}>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() =>
            router.navigate('/dashboard')
          }
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={24}
            color="#001133"
          />
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>
            Desludging Settings
          </Text>
        </View>

        <View style={styles.backButton} />

      </View>

      <View style={styles.headerBorder} />

      <ScrollView
        contentContainerStyle={
          styles.scrollContent
        }
        showsVerticalScrollIndicator={false}
      >

        {/* ================= MERGE ================= */}

        <TouchableOpacity
          style={[
            styles.mergeButton,
            merging &&
            styles.mergeButtonDisabled,
          ]}
          onPress={handleMerge}
          disabled={merging}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons
            name="merge"
            size={22}
            color="#FFFFFF"
          />

          <Text style={styles.mergeButtonText}>
            {merging
              ? 'MERGING...'
              : 'MERGE'}
          </Text>
        </TouchableOpacity>

        {/* ================= GENERAL ================= */}

        <Text style={styles.sectionTitle}>
          GENERAL
        </Text>

        <View style={styles.card}>

          <View style={styles.settingRow}>

            <View
              style={
                styles.settingTextContainer
              }
            >
              <Text
                style={styles.settingTitle}
              >
                Operating Mode
              </Text>

              <Text
                style={styles.settingSubtitle}
              >
                Select automatic or manual
                control
              </Text>
            </View>

            <View
              style={styles.toggleContainer}
            >

              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  operatingMode ===
                  'AUTO' &&
                  styles.toggleButtonActive,
                ]}
                onPress={() =>
                  handleModeSelect(
                    'AUTO'
                  )
                }
              >
                <Text
                  style={[
                    styles.toggleText,
                    operatingMode ===
                    'AUTO' &&
                    styles.toggleTextActive,
                  ]}
                >
                  AUTO
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  operatingMode ===
                  'MANUAL' &&
                  styles.toggleButtonActive,
                ]}
                onPress={() =>
                  handleModeSelect(
                    'MANUAL'
                  )
                }
              >
                <Text
                  style={[
                    styles.toggleText,
                    operatingMode ===
                    'MANUAL' &&
                    styles.toggleTextActive,
                  ]}
                >
                  MANUAL
                </Text>
              </TouchableOpacity>

            </View>

          </View>

        </View>

        {/* ================= DEVICES ================= */}

        <Text style={styles.sectionTitle}>
          DEVICES
        </Text>

        <View style={styles.card}>

          {/* ================= SOLENOID ================= */}

          <TouchableOpacity
            style={styles.deviceItem}
            onPress={() =>
              router.push('/desludging/solenoid')
            }
          >
            <View style={styles.deviceIconContainer}>
              <Image
                source={require('@/assets/images/solenoid.png')}
                style={styles.deviceIconSmall}
                resizeMode="contain"
              />
            </View>

            <View style={styles.deviceInfo}>
              <Text style={styles.deviceTitle}>
                {solenoidTypeName || 'Solenoid Valves'}
              </Text>

              <Text style={styles.deviceSubtitle}>
                {solenoidCount}{' '}
                {solenoidCount === 1 ? 'Valve' : 'Valves'}
              </Text>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={24}
              color="#111827"
            />
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* ================= INLET PUMP ================= */}

          <TouchableOpacity
            style={styles.deviceItem}
            onPress={() =>
              router.push('/desludging/inletpump')
            }
          >
            <View style={styles.deviceIconContainer}>
              <Image
                source={require('@/assets/images/inletpump.png')}
                style={styles.inletPumpIcon}
                resizeMode="contain"
              />
            </View>

            <View style={styles.deviceInfo}>
              <Text style={styles.deviceTitle}>
                {inletPumpTypeName || 'Inlet Pump'}
              </Text>

              <Text style={styles.deviceSubtitle}>
                {inletPumpCount}{' '}
                {inletPumpCount === 1 ? 'Pump' : 'Pumps'}
              </Text>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={24}
              color="#111827"
            />
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* ================= LEVEL SENSOR ================= */}

          <TouchableOpacity
            style={styles.deviceItem}
            onPress={() =>
              router.push('/desludging/contactorsensors')
            }
          >
            <View style={styles.deviceIconContainer}>
              <Image
                source={require('@/assets/images/contactor.png')}
                style={styles.deviceIconSmall}
                resizeMode="contain"
              />
            </View>

            <View style={styles.deviceInfo}>
              <Text style={styles.deviceTitle}>
                {levelSensorTypeName || 'Level Sensor'}
              </Text>

              <Text style={styles.deviceSubtitle}>
                {levelSensorCount}{' '}
                {levelSensorCount === 1 ? 'Sensor' : 'Sensors'}
              </Text>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={24}
              color="#111827"
            />
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* ================= MOTOR ================= */}

          <TouchableOpacity
            style={styles.deviceItem}
            onPress={() =>
              router.push('/desludging/motor1')
            }
          >
            <View style={styles.deviceIconContainer}>
              <Image
                source={require('@/assets/images/motor.png')}
                style={styles.deviceIcon}
                resizeMode="contain"
              />
            </View>

            <View style={styles.deviceInfo}>

              <Text style={styles.deviceTitle}>
                {motorEquipments[0]?.name || 'Motor'}
              </Text>

              <Text style={styles.deviceSubtitle}>
                {motorCount}{' '}
                {motorCount === 1 ? 'Motor' : 'Motors'}
              </Text>

            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={24}
              color="#111827"
            />

          </TouchableOpacity>

          <View style={styles.divider} />

          <View style={styles.divider} />

          {/* ================= COMPRESSOR ================= */}

          <TouchableOpacity
            style={styles.deviceItem}
            onPress={() =>
              router.push('/desludging/compressor')
            }
          >
            <View style={styles.deviceIconContainer}>
              <Image
                source={require('@/assets/images/Compressor.png')}
                style={styles.compressorIcon}
                resizeMode="contain"
              />
            </View>

            <View style={styles.deviceInfo}>
              <Text style={styles.deviceTitle}>
                {compressorEquipments[0]?.name ||
                  compressorTypeName ||
                  'Compressor'}
              </Text>

              <Text style={styles.deviceSubtitle}>
                {compressorCount}{' '}
                {compressorCount === 1
                  ? 'Compressor'
                  : 'Compressors'}
              </Text>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={24}
              color="#111827"
            />
          </TouchableOpacity>

        </View>





        {/* ================= ALERTS ================= */}

        <Text style={styles.sectionTitle}>
          ALERTS & NOTIFICATIONS
        </Text>

        <View style={styles.card}>

          <View style={styles.settingRow}>

            <View
              style={
                styles.settingTextContainer
              }
            >

              <Text
                style={styles.settingTitle}
              >
                Enable Notifications
              </Text>

              <Text
                style={styles.settingSubtitle}
              >
                Receive alerts for status
                changes
              </Text>

            </View>

            <Switch
              trackColor={{
                false: '#E5E7EB',
                true: '#009688',
              }}
              thumbColor="#FFFFFF"
              onValueChange={
                setNotifications
              }
              value={notifications}
            />

          </View>

        </View>

        {/* ================= ABOUT ================= */}

        <Text style={styles.sectionTitle}>
          ABOUT
        </Text>

        <View style={styles.card}>

          <View style={styles.aboutRow}>

            <Text
              style={styles.settingTitle}
            >
              App Version
            </Text>

            <Text
              style={styles.aboutValueText}
            >
              1.0.0
            </Text>

          </View>

          <View
            style={[
              styles.divider,
              {
                marginVertical: 12,
              },
            ]}
          />

          <View style={styles.aboutRow}>

            <Text
              style={styles.settingTitle}
            >
              PLC / Controller
            </Text>

            <View
              style={
                styles.connectedContainer
              }
            >

              <Text
                style={styles.connectedText}
              >
                Connected
              </Text>

              <View
                style={styles.connectedDot}
              />

            </View>

          </View>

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
    flex: 1,
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#001133',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },

  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
    marginTop: 24,
    marginBottom: 8,
    marginLeft: 4,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },

  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },

  settingTextContainer: {
    flex: 1,
    paddingRight: 16,
  },

  settingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#001133',
  },

  settingSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },

  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },

  toggleButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
  },

  toggleButtonActive: {
    backgroundColor: '#009688',
  },

  toggleText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#001133',
  },

  toggleTextActive: {
    color: '#FFFFFF',
  },

  // ================= DEVICE STYLES =================

  deviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    minHeight: 76,
  },

  deviceIconContainer: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },

  deviceIcon: {
    width: 44,
    height: 44,
  },

  deviceIconSmall: {
    width: 32,
    height: 32,
  },

  inletPumpIcon: {
    width: 34,
    height: 34,
  },

  compressorIcon: {
    width: 80,
    height: 80,
  },

  deviceInfo: {
    flex: 1,
    marginLeft: 12,
  },

  deviceTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#001133',
  },

  deviceSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },

  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
  },

  // ================= ABOUT =================

  aboutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },

  aboutValueText: {
    fontSize: 14,
    color: '#6B7280',
  },

  connectedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  connectedText: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '500',
    marginRight: 6,
  },

  connectedDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
  },

  // ================= MERGE =================

  mergeButton: {
    backgroundColor: '#14B8A6',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    marginBottom: 8,
  },

  mergeButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },

  mergeButtonDisabled: {
    opacity: 0.6,
  },
});