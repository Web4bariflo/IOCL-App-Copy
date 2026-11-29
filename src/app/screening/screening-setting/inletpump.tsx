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

export default function ScreeningInletPumpScreen() {
  const [currentState, setCurrentState] = useState<'ON' | 'OFF'>('OFF');

  const [pumpStartTime, setPumpStartTime] = useState<string | null>(null);
  const [pumpEndTime, setPumpEndTime] = useState<string | null>(null);
  const [pumpDuration, setPumpDuration] = useState<number | null>(null);

  const [activityLogs, setActivityLogs] = useState<
    {
      id: number;
      action: 'ON' | 'OFF';
      time: string;
      duration: number | null;
    }[]
  >([]);

  // START PUMP
  const handleStartPump = () => {
    const startedAt = new Date().toISOString();

    setCurrentState('ON');
    setPumpStartTime(startedAt);
    setPumpEndTime(null);
    setPumpDuration(null);

    setActivityLogs((previousLogs) => [
      {
        id: Date.now(),
        action: 'ON',
        time: startedAt,
        duration: null,
      },
      ...previousLogs,
    ]);
  };

  // STOP PUMP
  const handleStopPump = () => {
    if (currentState === 'OFF') return;

    const endedAt = new Date().toISOString();

    const duration = pumpStartTime
      ? Math.floor(
          (new Date(endedAt).getTime() -
            new Date(pumpStartTime).getTime()) / 1000
        )
      : 0;

    setCurrentState('OFF');
    setPumpStartTime(null);
    setPumpEndTime(endedAt);
    setPumpDuration(duration);

    setActivityLogs((previousLogs) => [
      {
        id: Date.now(),
        action: 'OFF',
        time: endedAt,
        duration,
      },
      ...previousLogs,
    ]);
  };

  // FORMAT DATE AND TIME
  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString([], {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}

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
          <Text style={styles.headerTitle}>Screening Inlet Pump</Text>
          <Text style={styles.headerSubtitle}>Manual Control</Text>
        </View>

        <View style={styles.backButton} />
      </View>

      <View style={styles.headerBorder} />

      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* PUMP STATUS CARD */}

        <View style={styles.card}>
          <View style={styles.statusCardContent}>

            <Image
              source={require('@/assets/images/inletpump.png')}
              style={styles.pumpLargeIcon}
              resizeMode="contain"
            />

            <View style={styles.statusTextContainer}>
              <Text style={styles.statusTitle}>Pump Status</Text>

              <View style={styles.statusRow}>
                <View
                  style={[
                    styles.statusDotGreen,
                    currentState === 'OFF' && styles.statusDotOff,
                  ]}
                />

                <Text
                  style={[
                    styles.statusTextGreen,
                    currentState === 'OFF' && styles.statusTextOff,
                  ]}
                >
                  {currentState === 'ON' ? 'Running' : 'Ready'}
                </Text>
              </View>

              <Text style={styles.statusSubtitle}>
                Screening System
              </Text>
            </View>

            <View
              style={[
                styles.offBadge,
                currentState === 'ON' && styles.onBadge,
              ]}
            >
              <Text
                style={[
                  styles.offBadgeText,
                  currentState === 'ON' && styles.onBadgeText,
                ]}
              >
                {currentState}
              </Text>
            </View>

          </View>
        </View>

        {/* MANUAL CONTROL CARD */}

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Manual Control</Text>

          <View style={styles.actionButtonsContainer}>

            <TouchableOpacity
              style={styles.startButton}
              onPress={handleStartPump}
              disabled={currentState === 'ON'}
            >
              <MaterialCommunityIcons
                name="power"
                size={24}
                color="#FFFFFF"
              />

              <Text style={styles.startButtonText}>
                START PUMP
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.stopButton}
              onPress={handleStopPump}
              disabled={currentState === 'OFF'}
            >
              <MaterialCommunityIcons
                name="stop-circle-outline"
                size={24}
                color="#DC2626"
              />

              <Text style={styles.stopButtonText}>
                STOP PUMP
              </Text>
            </TouchableOpacity>

          </View>
        </View>

        {/* START TIME */}

        {pumpStartTime && (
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
                {new Date(pumpStartTime).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Text>
            </View>
          </View>
        )}

        {/* END TIME AND RUNNING TIME */}

        {pumpEndTime && (
          <View style={styles.card}>

            <View style={styles.scheduleRow}>
              <View style={styles.scheduleLabelContainer}>
                <MaterialCommunityIcons
                  name="clock-outline"
                  size={22}
                  color="#1A5B9C"
                />

                <Text style={styles.scheduleLabel}>
                  End Time
                </Text>
              </View>

              <View style={styles.timeInputBox}>
                <Text style={styles.timeInputText}>
                  {new Date(pumpEndTime).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.scheduleRow}>
              <View style={styles.scheduleLabelContainer}>
                <MaterialCommunityIcons
                  name="clock-outline"
                  size={22}
                  color="#1A5B9C"
                />

                <Text style={styles.scheduleLabel}>
                  Running Time
                </Text>
              </View>

              <View style={styles.timeInputBox}>
                <Text style={styles.timeInputText}>
                  {pumpDuration !== null
                    ? `${Math.floor(pumpDuration / 60)} min ${pumpDuration % 60} sec`
                    : '--'}
                </Text>
              </View>
            </View>

          </View>
        )}

        {/* OPERATION LOG CARD */}

        <View style={styles.card}>
          <View style={styles.logHeader}>
            <Text style={styles.cardTitle}>
              Operation Log
            </Text>

            <View style={styles.viewAllRow}>
              <Text style={styles.viewAllText}>
                View All
              </Text>

              <MaterialCommunityIcons
                name="chevron-right"
                size={20}
                color="#0D9488"
              />
            </View>
          </View>

          {activityLogs.length === 0 ? (
            <View style={styles.emptyLogContainer}>
              <MaterialCommunityIcons
                name="history"
                size={28}
                color="#9CA3AF"
              />

              <Text style={styles.emptyLogText}>
                No operation logs found
              </Text>
            </View>
          ) : (
            activityLogs.map((log, index) => (
              <View key={log.id}>

                <View style={styles.logRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.logTime}>
                      {formatDateTime(log.time)}
                    </Text>

                    <Text style={styles.logStage}>
                      Screening Inlet Pump
                    </Text>
                  </View>

                  <View style={styles.logStatusContainer}>
                    <Text
                      style={[
                        styles.logStatusText,
                        {
                          color:
                            log.action === 'ON'
                              ? '#10B981'
                              : '#6B7280',
                        },
                      ]}
                    >
                      {log.action === 'ON'
                        ? 'Pump Started'
                        : 'Pump Stopped'}
                    </Text>

                    <View
                      style={[
                        styles.logStatusDot,
                        {
                          backgroundColor:
                            log.action === 'ON'
                              ? '#10B981'
                              : '#6B7280',
                        },
                      ]}
                    />
                  </View>
                </View>

                {log.duration !== null && (
                  <Text style={styles.logDuration}>
                    Running Time: {Math.floor(log.duration / 60)} min{' '}
                    {log.duration % 60} sec
                  </Text>
                )}

                {index < activityLogs.length - 1 && (
                  <View style={styles.logDivider} />
                )}

              </View>
            ))
          )}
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
    fontWeight: '700',
    color: '#1E3A8A',
  },

  headerSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },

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

  statusCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  pumpLargeIcon: {
    width: 56,
    height: 56,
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
    backgroundColor: '#10B981',
    marginRight: 6,
  },

  statusTextGreen: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '500',
  },

  statusSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },

  offBadge: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },

  offBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
  },

  statusDotOff: {
    backgroundColor: '#6B7280',
  },

  statusTextOff: {
    color: '#6B7280',
  },

  onBadge: {
    backgroundColor: '#D1FAE5',
  },

  onBadgeText: {
    color: '#059669',
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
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
    fontSize: 14,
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
    fontSize: 14,
    marginLeft: 6,
  },

  scheduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginBottom: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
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

  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 4,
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
