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

export default function DispenserScreen() {
  const [operatingMode, setOperatingMode] = useState<'MANUAL' | 'AUTO'>('MANUAL');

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

        <Text style={styles.headerTitle}>Dispenser Settings</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ================= TOP BANNER ================= */}
        <View style={styles.bannerButton}>
          <Text style={styles.bannerText}>DISPENSER (D)</Text>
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
        <Text style={styles.sectionTitle}>DEVICES</Text>

        <View style={styles.card}>
          {/* Compressor */}
          <TouchableOpacity
            style={styles.deviceRow}
            onPress={() => router.push('/desludging/compressor')}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons
                name="fan"
                size={24}
                color="#2563EB"
              />
            </View>

            <View style={styles.deviceInfo}>
              <Text style={styles.deviceTitle}>Compressor</Text>
              <Text style={styles.deviceSubtitle}>1 Compressor · C1</Text>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={22}
              color="#111827"
            />
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* Solenoid Valve 1 */}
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
              <Text style={styles.deviceTitle}>Solenoid Valve 1</Text>
              <Text style={styles.deviceSubtitle}>2 Valves · S1</Text>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={22}
              color="#111827"
            />
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* Solenoid Valve 2 */}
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
              <Text style={styles.deviceTitle}>Solenoid Valve 2</Text>
              <Text style={styles.deviceSubtitle}>1 Valve · S2</Text>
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

  bannerButton: {
    backgroundColor: '#00A89D',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },

  bannerText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.5,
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
