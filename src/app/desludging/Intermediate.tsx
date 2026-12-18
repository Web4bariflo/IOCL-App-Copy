import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

type TankKey = 'L1' | 'L2';

const TANK_DEVICES: Record<
  TankKey,
  { solenoid: string; levelSensor: string; compressor: string }
> = {
  L1: {
    solenoid: '1 Valve · S3',
    levelSensor: 'L1',
    compressor: 'C1',
  },
  L2: {
    solenoid: '1 Valve · S4',
    levelSensor: 'L2',
    compressor: 'C2',
  },
};

export default function IntermediateScreen() {
  const [selectedTank, setSelectedTank] = useState<TankKey>('L1');
  const [operatingMode, setOperatingMode] = useState<'MANUAL' | 'AUTO'>('MANUAL');

  const devices = TANK_DEVICES[selectedTank];

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* ================= HEADER ================= */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons name="arrow-left" size={22} color="#111827" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Intermediate Tanks</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ================= TANK TABS ================= */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tabButton,
              selectedTank === 'L1' && styles.tabButtonActive,
            ]}
            onPress={() => setSelectedTank('L1')}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.tabText,
                selectedTank === 'L1' && styles.tabTextActive,
              ]}
            >
              TANK L1
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabButton,
              selectedTank === 'L2' && styles.tabButtonActive,
            ]}
            onPress={() => setSelectedTank('L2')}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.tabText,
                selectedTank === 'L2' && styles.tabTextActive,
              ]}
            >
              TANK L2
            </Text>
          </TouchableOpacity>
        </View>

        {/* ================= GENERAL ================= */}
        <Text style={styles.sectionTitle}>GENERAL</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Operating Mode</Text>

          <TouchableOpacity
            style={styles.modeButton}
            onPress={() =>
              setOperatingMode((prev) => (prev === 'MANUAL' ? 'AUTO' : 'MANUAL'))
            }
            activeOpacity={0.85}
          >
            <Text style={styles.modeButtonText}>{operatingMode}</Text>
          </TouchableOpacity>
        </View>

        {/* ================= DEVICES ================= */}
        <Text style={styles.sectionTitle}>DEVICES — {selectedTank}</Text>

        <View style={styles.card}>
          {/* Solenoid Valve */}
          <TouchableOpacity
            style={styles.deviceRow}
            onPress={() => router.push('/desludging/solenoid')}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons
                name="vector-polyline"
                size={24}
                color="#2563EB"
              />
            </View>

            <View style={styles.deviceInfo}>
              <Text style={styles.deviceTitle}>Solenoid Valve</Text>
              <Text style={styles.deviceSubtitle}>{devices.solenoid}</Text>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={22}
              color="#111827"
            />
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* Level Sensor */}
          <TouchableOpacity
            style={styles.deviceRow}
            onPress={() => router.push('/desludging/contactorsensors')}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons
                name="access-point"
                size={24}
                color="#2563EB"
              />
            </View>

            <View style={styles.deviceInfo}>
              <Text style={styles.deviceTitle}>Level Sensor</Text>
              <Text style={styles.deviceSubtitle}>{devices.levelSensor}</Text>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={22}
              color="#111827"
            />
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* Compressor */}
          <TouchableOpacity
            style={styles.deviceRow}
            onPress={() => router.push('/desludging/compressor')}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons
                name="engine-outline"
                size={24}
                color="#2563EB"
              />
            </View>

            <View style={styles.deviceInfo}>
              <Text style={styles.deviceTitle}>Compressor</Text>
              <Text style={styles.deviceSubtitle}>{devices.compressor}</Text>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={22}
              color="#111827"
            />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#F3F4F6',
  },

  backButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginRight: 8,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 32,
  },

  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
    marginBottom: 18,
  },

  tabButton: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },

  tabButtonActive: {
    backgroundColor: '#008B8B',
  },

  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    letterSpacing: 0.4,
  },

  tabTextActive: {
    color: '#FFFFFF',
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 8,
    marginLeft: 2,
    letterSpacing: 0.5,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 14,
  },

  modeButton: {
    alignSelf: 'center',
    backgroundColor: '#008B8B',
    borderRadius: 8,
    paddingVertical: 11,
    paddingHorizontal: 56,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },

  modeButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.5,
  },

  deviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },

  iconContainer: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  deviceInfo: {
    flex: 1,
  },

  deviceTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },

  deviceSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },

  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 2,
  },
});
