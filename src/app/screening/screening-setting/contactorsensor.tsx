
import React, { useState } from 'react';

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

export default function ScreeningContactorSensorScreen() {
  const [activeTab, setActiveTab] = useState<
    'SENSOR 1' | 'SENSOR 2'
  >('SENSOR 1');

  // =========================================================
  // STATIC SENSOR STATUS
  // =========================================================

  const sensorStates = {
    'SENSOR 1': 'ON',
    'SENSOR 2': 'ON',
  };

  const bothSensorsOnline =
    sensorStates['SENSOR 1'] === 'ON' &&
    sensorStates['SENSOR 2'] === 'ON';

  const activeSensorCount = bothSensorsOnline ? 2 : 0;

  // =========================================================
  // STATIC DETECTION LOGS
  // =========================================================

  const detectionLogs = {
    'SENSOR 1': [
      {
        id: 1,
        action: 'ON',
        started_at: '2026-11-28T09:30:00',
        ended_at: null,
        duration_seconds: null,
      },
      {
        id: 2,
        action: 'OFF',
        started_at: null,
        ended_at: '2026-11-28T08:45:00',
        duration_seconds: 120,
      },
      {
        id: 3,
        action: 'ON',
        started_at: '2026-11-28T08:20:00',
        ended_at: null,
        duration_seconds: null,
      },
    ],

    'SENSOR 2': [
      {
        id: 4,
        action: 'ON',
        started_at: '2026-11-28T09:35:00',
        ended_at: null,
        duration_seconds: null,
      },
      {
        id: 5,
        action: 'OFF',
        started_at: null,
        ended_at: '2026-11-28T08:50:00',
        duration_seconds: 150,
      },
      {
        id: 6,
        action: 'ON',
        started_at: '2026-11-28T08:25:00',
        ended_at: null,
        duration_seconds: null,
      },
    ],
  };

  const currentDetectionLogs = detectionLogs[activeTab];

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
            router.navigate(
              '/screening/settings'
            )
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
            Contactless Sensors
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

              {/* CONNECTION STATUS */}

              <View style={styles.statusRow}>
                <View
                  style={[
                    styles.statusDotGreen,
                    {
                      backgroundColor:
                        activeSensorCount === 2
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
                        activeSensorCount === 2
                          ? '#10B981'
                          : '#6B7280',
                    },
                  ]}
                >
                  {activeSensorCount === 2
                    ? 'Connected'
                    : 'Offline'}
                </Text>
              </View>

              {/* SENSOR COUNT */}

              <Text style={styles.statusSubtitle}>
                {activeSensorCount === 2
                  ? '2 sensors online'
                  : '2 sensors offline'}
              </Text>
            </View>

            {/* ACTIVE / OFF BADGE */}

            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor:
                    activeSensorCount === 2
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
                      activeSensorCount === 2
                        ? '#FFFFFF'
                        : '#6B7280',
                  },
                ]}
              >
                {activeSensorCount === 2
                  ? 'ACTIVE'
                  : 'OFF'}
              </Text>
            </View>

          </View>
        </View>

        {/* ================= SENSOR TABS ================= */}

        <View style={styles.tabsContainer}>

          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === 'SENSOR 1' &&
                styles.tabButtonActive,
            ]}
            onPress={() => setActiveTab('SENSOR 1')}
          >
            <Text
              style={[
                styles.tabButtonText,
                activeTab === 'SENSOR 1' &&
                  styles.tabButtonTextActive,
              ]}
            >
              SENSOR 1
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === 'SENSOR 2' &&
                styles.tabButtonActive,
            ]}
            onPress={() => setActiveTab('SENSOR 2')}
          >
            <Text
              style={[
                styles.tabButtonText,
                activeTab === 'SENSOR 2' &&
                  styles.tabButtonTextActive,
              ]}
            >
              SENSOR 2
            </Text>
          </TouchableOpacity>

        </View>

        {/* ================= DETECTION LOG ================= */}

        <View style={styles.card}>

          <View style={styles.logHeader}>
            <Text style={styles.cardTitle}>
              Detection Log
            </Text>

            <TouchableOpacity style={styles.viewAllRow}>
              <Text style={styles.viewAllText}>
                View All
              </Text>

              <MaterialCommunityIcons
                name="chevron-right"
                size={20}
                color="#0D9488"
              />
            </TouchableOpacity>
          </View>

          {/* ================= NO LOGS ================= */}

          {currentDetectionLogs.length === 0 && (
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

          {/* ================= STATIC LOGS ================= */}

          {currentDetectionLogs.map((log, index) => {
            const isStarted = log.action === 'ON';

            const logTime = isStarted
              ? log.started_at
              : log.ended_at;

            return (
              <React.Fragment key={log.id}>

                <View style={styles.logRow}>

                  <View style={{ flex: 1 }}>
                    <Text style={styles.logTime}>
                      {formatDateTime(logTime ?? '')}
                    </Text>

                    <Text style={styles.logStage}>
                      Screening {activeTab}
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
                  log.duration_seconds !== null && (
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

                {index < currentDetectionLogs.length - 1 && (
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
});
