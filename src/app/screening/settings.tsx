import React, { useState, useEffect } from 'react';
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
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getStageEquipments } from '../../api/screenApi';

export default function ScreeningSettingsScreen() {
  const [operatingMode, setOperatingMode] =
    useState<'AUTO' | 'MANUAL'>('MANUAL');
  const [notifications, setNotifications] = useState(true);

  const [equipmentTypes, setEquipmentTypes] = useState<any[]>([]);
  const [loadingEquipments, setLoadingEquipments] = useState(true);

  // Fetch Screening Stage Equipments
  // const fetchStageEquipments = async () => {
  //   try {
  //     setLoadingEquipments(true);

  //     const storedStageId = await AsyncStorage.getItem(
  //       'screeningStageId'
  //     );

  //     if (!storedStageId) {
  //       console.log('Screening Stage ID not found');
  //       setEquipmentTypes([]);
  //       await AsyncStorage.removeItem('screeningInletPumpIds');
  //       return;
  //     }

  //     const stageId = Number(storedStageId);

  //     console.log('Screening Stage ID:', stageId);

  //     const response = await getStageEquipments(stageId);

  //     console.log('Screening Equipments Response:', response);

  //     if (response?.success) {
  //       const equipmentData = response.data.equipment_types || [];

  //       // Find Inlet Pump
  //       const inletPumpData = equipmentData.find(
  //         (item: any) =>
  //           item.equipment_type?.name === 'Inlet Pump'
  //       );

  //       // Extract Inlet Pump IDs
  //       const inletPumpIds =
  //         inletPumpData?.equipments?.map(
  //           (equipment: any) => equipment.id
  //         ) || [];

  //       // Store Inlet Pump IDs in AsyncStorage
  //       await AsyncStorage.setItem(
  //         'screeningInletPumpIds',
  //         JSON.stringify(inletPumpIds)
  //       );

  //       console.log('Screening Inlet Pump IDs:', inletPumpIds);

  //       // Store equipment data in state
  //       setEquipmentTypes(equipmentData);

  //     } else {
  //       setEquipmentTypes([]);
  //       await AsyncStorage.removeItem('screeningInletPumpIds');
  //     }

  //   } catch (error) {
  //     console.error('Failed to fetch Screening Equipments:', error);
  //     setEquipmentTypes([]);
  //     await AsyncStorage.removeItem('screeningInletPumpIds');

  //   } finally {
  //     setLoadingEquipments(false);
  //   }
  // };

  const fetchStageEquipments = async () => {
    try {
      setLoadingEquipments(true);

      const storedStageId = await AsyncStorage.getItem(
        'screeningStageId'
      );

      if (!storedStageId) {
        console.log('Screening Stage ID not found');

        setEquipmentTypes([]);

        await AsyncStorage.multiRemove([
          'screeningInletPumpIds',
          'screeningLevelSensorIds',
        ]);

        return;
      }

      const stageId = Number(storedStageId);

      if (!Number.isInteger(stageId) || stageId <= 0) {
        console.log('Invalid Screening Stage ID');

        setEquipmentTypes([]);

        await AsyncStorage.multiRemove([
          'screeningInletPumpIds',
          'screeningLevelSensorIds',
        ]);

        return;
      }

      console.log('Screening Stage ID:', stageId);

      const response = await getStageEquipments(stageId);

      console.log('Screening Equipments Response:', response);

      if (response?.success) {
        const equipmentData =
          response.data.equipment_types || [];

        // ================= INLET PUMP =================

        const inletPumpData = equipmentData.find(
          (item: any) =>
            item.equipment_type?.name === 'Inlet Pump'
        );

        const inletPumpIds =
          inletPumpData?.equipments?.map(
            (equipment: any) => equipment.id
          ) || [];

        // ================= LEVEL SENSOR =================

        const levelSensorData = equipmentData.find(
          (item: any) =>
            item.equipment_type?.name === 'Level Sensor'
        );

        const levelSensorIds =
          levelSensorData?.equipments?.map(
            (equipment: any) => equipment.id
          ) || [];

        // ================= STORE IDs =================

        await AsyncStorage.multiSet([
          [
            'screeningStageId',
            String(stageId),
          ],
          [
            'screeningInletPumpIds',
            JSON.stringify(inletPumpIds),
          ],
          [
            'screeningLevelSensorIds',
            JSON.stringify(levelSensorIds),
          ],
        ]);

        console.log('Screening Stage ID:', stageId);

        console.log(
          'Screening Inlet Pump IDs:',
          inletPumpIds
        );

        console.log(
          'Screening Level Sensor IDs:',
          levelSensorIds
        );

        // Store equipment data in state
        setEquipmentTypes(equipmentData);

      } else {
        setEquipmentTypes([]);

        await AsyncStorage.multiRemove([
          'screeningInletPumpIds',
          'screeningLevelSensorIds',
        ]);
      }

    } catch (error) {
      console.error(
        'Failed to fetch Screening Equipments:',
        error
      );

      setEquipmentTypes([]);

      await AsyncStorage.multiRemove([
        'screeningInletPumpIds',
        'screeningLevelSensorIds',
      ]);

    } finally {
      setLoadingEquipments(false);
    }
  };

  // Call API when screen opens
  useEffect(() => {
    fetchStageEquipments();
  }, []);

  // Find Inlet Pump for displaying in UI
  const inletPump = equipmentTypes.find(
    (item) => item.equipment_type?.name === 'Inlet Pump'
  );

  // Find Level Sensor for displaying in UI
  const levelSensor = equipmentTypes.find(
    (item) => item.equipment_type?.name === 'Level Sensor'
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={24}
            color="#111827"
          />
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Settings</Text>
          <Text style={styles.headerSubtitle}>Screening</Text>
        </View>

        <View style={styles.backButton} />
      </View>

      <View style={styles.headerBorder} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Merge Button */}
        <TouchableOpacity
          style={styles.mergeButton}
          onPress={() => {
            // Static - no API call
            console.log('Merge pressed for Screening');
          }}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons
            name="merge"
            size={22}
            color="#FFFFFF"
          />
          <Text style={styles.mergeButtonText}>MERGE</Text>
        </TouchableOpacity>

        {/* General */}
        <Text style={styles.sectionTitle}>GENERAL</Text>

        <View style={styles.card}>
          <View style={styles.settingRow}>
            <View style={styles.settingTextContainer}>
              <Text style={styles.settingTitle}>Operating Mode</Text>
              <Text style={styles.settingSubtitle}>
                Select automatic or manual control
              </Text>
            </View>

            <View style={styles.toggleContainer}>
              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  operatingMode === 'AUTO' && styles.toggleButtonActive,
                ]}
                onPress={() => {
                  setOperatingMode('AUTO');
                  router.replace('/screening');
                }}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.toggleText,
                    operatingMode === 'AUTO' && styles.toggleTextActive,
                  ]}
                >
                  AUTO
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  operatingMode === 'MANUAL' && styles.toggleButtonActive,
                ]}
                onPress={() => setOperatingMode('MANUAL')}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.toggleText,
                    operatingMode === 'MANUAL' && styles.toggleTextActive,
                  ]}
                >
                  MANUAL
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Devices */}
        {/* ================= DEVICES ================= */}

        <Text style={styles.sectionTitle}>DEVICES</Text>

        <View style={styles.card}>

          {loadingEquipments ? (

            <Text style={{ paddingVertical: 16, color: '#6B7280' }}>
              Loading equipments...
            </Text>

          ) : (

            <>

              {/* ================= INLET PUMP ================= */}

              {inletPump && inletPump.count > 0 && (

                <TouchableOpacity
                  style={styles.deviceRow}
                  onPress={() => {
                    router.push('/screening/screening-setting/inletpump');
                  }}
                  activeOpacity={0.7}
                >

                  <Image
                    source={require('@/assets/images/inletpump.png')}
                    style={styles.deviceIcon}
                    resizeMode="contain"
                  />

                  <View style={styles.settingTextContainer}>

                    <Text style={styles.settingTitle}>
                      {inletPump.equipment_type.name}
                    </Text>

                    <Text style={styles.settingSubtitle}>
                      {inletPump.count}{' '}
                      {inletPump.count === 1 ? 'Pump' : 'Pumps'}
                    </Text>

                  </View>

                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={24}
                    color="#111827"
                  />

                </TouchableOpacity>

              )}


              {/* ================= DIVIDER ================= */}

              {inletPump &&
                inletPump.count > 0 &&
                levelSensor &&
                levelSensor.count > 0 && (

                  <View style={styles.divider} />

                )}


              {/* ================= LEVEL SENSOR ================= */}

              {levelSensor && levelSensor.count > 0 && (

                <TouchableOpacity
                  style={styles.deviceRow}
                  onPress={() => {
                    router.push(
                      '/screening/screening-setting/contactorsensor'
                    );
                  }}
                  activeOpacity={0.7}
                >

                  <Image
                    source={require('@/assets/images/contactor.png')}
                    style={styles.deviceIcon}
                    resizeMode="contain"
                  />

                  <View style={styles.settingTextContainer}>

                    <Text style={styles.settingTitle}>
                      {levelSensor.equipment_type.name}
                    </Text>

                    <Text style={styles.settingSubtitle}>
                      {levelSensor.count}{' '}
                      {levelSensor.count === 1 ? 'Sensor' : 'Sensors'}
                    </Text>

                  </View>

                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={24}
                    color="#111827"
                  />

                </TouchableOpacity>

              )}


              {/* ================= NO EQUIPMENT ================= */}

              {(!inletPump || inletPump.count === 0) &&
                (!levelSensor || levelSensor.count === 0) && (

                  <Text style={{ paddingVertical: 16, color: '#6B7280' }}>
                    No equipment available
                  </Text>

                )}

            </>

          )}

        </View>

        {/* Alerts & Notifications */}
        <Text style={styles.sectionTitle}>ALERTS & NOTIFICATIONS</Text>

        <View style={styles.card}>
          <View style={styles.settingRow}>
            <View style={styles.settingTextContainer}>
              <Text style={styles.settingTitle}>Enable Notifications</Text>
              <Text style={styles.settingSubtitle}>
                Receive alerts for status changes
              </Text>
            </View>

            <Switch
              trackColor={{
                false: '#E5E7EB',
                true: '#14B8A6',
              }}
              thumbColor="#FFFFFF"
              ios_backgroundColor="#E5E7EB"
              onValueChange={setNotifications}
              value={notifications}
            />
          </View>
        </View>

        {/* About */}
        <Text style={styles.sectionTitle}>ABOUT</Text>

        <View style={styles.card}>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>App Version</Text>
            <Text style={styles.aboutValue}>1.0.0</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>PLC / Controller</Text>
            <View style={styles.statusRow}>
              <Text style={styles.statusTextGreen}>Connected</Text>
              <View style={styles.statusDotGreen} />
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
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#159AA3',
    marginTop: 3,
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
    borderWidth: 1,
    borderColor: '#F3F4F6',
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
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  settingSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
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
    backgroundColor: '#14B8A6',
  },
  toggleText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#111827',
  },
  toggleTextActive: {
    color: '#FFFFFF',
  },
  deviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  deviceIcon: {
    width: 24,
    height: 24,
    marginRight: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginLeft: 40,
  },
  aboutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  aboutLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  aboutValue: {
    fontSize: 14,
    color: '#6B7280',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusTextGreen: {
    fontSize: 14,
    fontWeight: '500',
    color: '#10B981',
  },
  statusDotGreen: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
    marginLeft: 8,
  },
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
});