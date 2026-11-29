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

export default function SolenoidScreen() {
  const [activeTab, setActiveTab] = useState<'VALVE 1' | 'VALVE 2'>('VALVE 1');

  // Static dummy data
  const [valveStartTime] = useState<string | null>('2026-11-28T10:15:00');
  const [valveCloseTime] = useState<string | null>('2026-11-28T10:42:00');
  const [valveDuration] = useState<number | null>(1620); // seconds

  // Static activity logs
  const activityLogs = [
    {
      id: 1,
      action: 'ON',
      started_at: '2026-11-28T10:15:00',
      ended_at: null,
      duration_seconds: null,
      stage: { name: 'Screening' },
      created_at: '2026-11-28T10:15:00',
    },
    {
      id: 2,
      action: 'OFF',
      started_at: '2026-11-28T09:30:00',
      ended_at: '2026-11-28T09:55:00',
      duration_seconds: 1500,
      stage: { name: 'Screening' },
      created_at: '2026-11-28T09:55:00',
    },
    {
      id: 3,
      action: 'ON',
      started_at: '2026-11-28T08:10:00',
      ended_at: null,
      duration_seconds: null,
      stage: { name: 'Screening' },
      created_at: '2026-11-28T08:10:00',
    },
  ];

  const formatDateTime = (dateString: string | null) => {
  if (!dateString) return '--';

  const date = new Date(dateString);

  return date.toLocaleString([], {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
};

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.navigate('/screening/settings')}
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={24}
            color="#1E3A8A"
          />
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Solenoid Valves</Text>
          <Text style={styles.headerSubtitle}>Manual Control</Text>
        </View>

        <View style={styles.backButton} />
      </View>

      <View style={styles.headerBorder} />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Valve Status Card */}
        <View style={styles.card}>
          <View style={styles.statusCardContent}>
            <Image
              source={require('@/assets/images/solenoid.png')}
              style={styles.valveLargeIcon}
              resizeMode="contain"
            />

            <View style={styles.statusTextContainer}>
              <Text style={styles.statusTitle}>Valve Status</Text>

              <View style={styles.statusRow}>
                <View style={styles.statusDotGreen} />
                <Text style={styles.statusTextGreen}>Connected</Text>
              </View>

              <Text style={styles.statusSubtitle}>2 valves online</Text>
            </View>

            <View style={styles.activeBadge}>
              <Text style={styles.activeBadgeText}>ACTIVE</Text>
            </View>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === 'VALVE 1' && styles.tabButtonActive,
            ]}
            onPress={() => setActiveTab('VALVE 1')}
          >
            <Text
              style={[
                styles.tabButtonText,
                activeTab === 'VALVE 1' && styles.tabButtonTextActive,
              ]}
            >
              VALVE 1
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === 'VALVE 2' && styles.tabButtonActive,
            ]}
            onPress={() => setActiveTab('VALVE 2')}
          >
            <Text
              style={[
                styles.tabButtonText,
                activeTab === 'VALVE 2' && styles.tabButtonTextActive,
              ]}
            >
              VALVE 2
            </Text>
          </TouchableOpacity>
        </View>

        {/* Manual Control Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Solenoid Valve {activeTab === 'VALVE 1' ? '1' : '2'}
          </Text>
          <Text style={styles.cardSubtitle}>Manual flow control</Text>

          <View style={styles.actionButtonsContainer}>
            <TouchableOpacity
              style={styles.openButton}
              onPress={() => console.log('Open Valve pressed (static)')}
            >
              <MaterialCommunityIcons
                name="pipe-valve"
                size={24}
                color="#FFFFFF"
              />
              <Text style={styles.openButtonText}>OPEN VALVE</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => console.log('Close Valve pressed (static)')}
            >
              <MaterialCommunityIcons
                name="stop-circle-outline"
                size={24}
                color="#DC2626"
              />
              <Text style={styles.closeButtonText}>CLOSE VALVE</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Valve Schedule Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Valve Schedule</Text>
          <Text style={styles.cardSubtitle}>
            Set the valve operating window
          </Text>

          {/* Open Time */}
          {valveStartTime && (
            <View style={styles.scheduleRow}>
              <View style={styles.scheduleLabelContainer}>
                <MaterialCommunityIcons
                  name="clock-outline"
                  size={22}
                  color="#1A5B9C"
                />
                <Text style={styles.scheduleLabel}>Open Time</Text>
              </View>
              <View style={styles.timeInputBox}>
                <Text style={styles.timeInputText}>
                  {new Date(valveStartTime).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </Text>
              </View>
            </View>
          )}

          {/* Close Time + Duration */}
          {valveCloseTime && (
            <>
              <View style={styles.scheduleRow}>
                <View style={styles.scheduleLabelContainer}>
                  <MaterialCommunityIcons
                    name="clock-outline"
                    size={22}
                    color="#1A5B9C"
                  />
                  <Text style={styles.scheduleLabel}>Close Time</Text>
                </View>
                <View style={styles.timeInputBox}>
                  <Text style={styles.timeInputText}>
                    {new Date(valveCloseTime).toLocaleTimeString([], {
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
                    name="timer-outline"
                    size={22}
                    color="#1A5B9C"
                  />
                  <Text style={styles.scheduleLabel}>Open Duration</Text>
                </View>
                <View style={styles.timeInputBox}>
                  <Text style={styles.timeInputText}>
                    {valveDuration !== null
                      ? `${Math.floor(valveDuration / 60)} min ${
                          valveDuration % 60
                        } sec`
                      : '--'}
                  </Text>
                </View>
              </View>
            </>
          )}
        </View>

        {/* Information */}
        <View style={styles.infoRow}>
          <MaterialCommunityIcons
            name="information-outline"
            size={16}
            color="#6B7280"
          />
          <Text style={styles.infoText}>
            Switch to Valve 2 to view its schedule and history.
          </Text>
        </View>

        {/* Valve Activity Log */}
        <View style={styles.card}>
          <View style={styles.logHeader}>
            <Text style={styles.cardTitle}>Valve Activity Log</Text>
            <TouchableOpacity style={styles.viewAllRow}>
              <Text style={styles.viewAllText}>View All</Text>
              <MaterialCommunityIcons
                name="chevron-right"
                size={20}
                color="#0D9488"
              />
            </TouchableOpacity>
          </View>

          {activityLogs.map((log, index) => {
            const isOpened = log.action === 'ON';

            return (
              <React.Fragment key={log.id}>
                <View style={styles.logRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.logTime}>
                      {formatDateTime(
                        isOpened ? log.started_at : log.ended_at
                      )}
                    </Text>
                    <Text style={styles.logStage}>
                      {log.stage?.name ?? '--'}
                    </Text>
                  </View>

                  <View style={styles.logStatusContainer}>
                    <Text
                      style={[
                        styles.logStatusText,
                        { color: isOpened ? '#10B981' : '#6B7280' },
                      ]}
                    >
                      {isOpened ? 'Valve Opened' : 'Valve Closed'}
                    </Text>
                    <View
                      style={[
                        styles.logStatusDot,
                        {
                          backgroundColor: isOpened ? '#10B981' : '#6B7280',
                        },
                      ]}
                    />
                  </View>
                </View>

                {log.duration_seconds != null && (
                  <Text style={styles.logDuration}>
                    Duration: {Math.floor(log.duration_seconds / 60)} min{' '}
                    {log.duration_seconds % 60} sec
                  </Text>
                )}

                {index < activityLogs.length - 1 && (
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
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  statusCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  valveLargeIcon: {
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
  activeBadge: {
    backgroundColor: '#0D9488',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  activeBadgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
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
  actionButtonsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  openButton: {
    flex: 1,
    backgroundColor: '#0D9488',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
  },
  openButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
    marginLeft: 6,
  },
  closeButton: {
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
  closeButtonText: {
    color: '#DC2626',
    fontWeight: '600',
    fontSize: 13,
    marginLeft: 6,
  },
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
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  infoText: {
    fontSize: 13,
    color: '#6B7280',
    marginLeft: 6,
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