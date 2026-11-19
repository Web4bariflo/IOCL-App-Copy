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

export default function FlowSensorScreen() {
    const [currentState, setCurrentState] = useState<'ON' | 'OFF'>('OFF');
    const [startTime, setStartTime] = useState<string | null>(null);
    const [endTime, setEndTime] = useState<string | null>(null);
    const [duration, setDuration] = useState<number | null>(null);

    // Dummy logs (replace with API later)
    const activityLogs = [
        {
            id: 1,
            time: '31 Oct, 18:38',
            duration: 'Duration 0 min 9 sec',
            status: 'Flow Detected',
            isFlow: true,
        },
        {
            id: 2,
            time: '31 Oct, 18:37',
            duration: 'Duration 0 min 9 sec',
            status: 'No Flow',
            isFlow: false,
        },
    ];

    const handleStart = () => {
        const now = new Date().toISOString();
        setCurrentState('ON');
        setStartTime(now);
        setEndTime(null);
        setDuration(null);
    };

    const handleStop = () => {
        const now = new Date().toISOString();
        setCurrentState('OFF');
        setEndTime(now);

        if (startTime) {
            const diffInSeconds = Math.floor(
                (new Date(now).getTime() - new Date(startTime).getTime()) / 1000
            );
            setDuration(diffInSeconds);
        }

        setStartTime(null);
    };

    const formatTime = (dateString: string | null) => {
        if (!dateString) return '--';
        return new Date(dateString).toLocaleTimeString([], {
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
                    onPress={() => router.navigate('/inlet/wastewater/settings')}
                >
                    <MaterialCommunityIcons
                        name="arrow-left"
                        size={24}
                        color="#0D9488"
                    />
                </TouchableOpacity>

                <View style={styles.headerTitleContainer}>
                    <Text style={styles.headerTitle}>Flow Sensor</Text>
                    <Text style={styles.headerSubtitle}>Manual Monitoring</Text>
                </View>

                <View style={styles.backButton} />
            </View>

            <View style={styles.headerBorder} />

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Sensor Status Card */}
                <View style={styles.card}>
                    <View style={styles.statusCardContent}>
                        <Image
                            source={require('@/assets/images/flow-sensor.png')}
                            style={styles.sensorLargeIcon}
                            resizeMode="contain"
                        />

                        <View style={styles.statusTextContainer}>
                            <Text style={styles.statusTitle}>Sensor Status</Text>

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
                                    {currentState === 'ON' ? 'Monitoring' : 'Ready'}
                                </Text>
                            </View>

                            <Text style={styles.statusSubtitle}>1 sensor online</Text>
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
                                {currentState === 'ON' ? 'ON' : 'OFF'}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Manual Control Card */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Manual Control</Text>

                    <View style={styles.actionButtonsContainer}>
                        <TouchableOpacity
                            style={styles.startButton}
                            onPress={handleStart}
                        >
                            <MaterialCommunityIcons name="power" size={24} color="#FFFFFF" />
                            <Text style={styles.startButtonText}>START FLOW SENSOR</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.stopButton}
                            onPress={handleStop}
                        >
                            <MaterialCommunityIcons
                                name="stop-circle-outline"
                                size={24}
                                color="#DC2626"
                            />
                            <Text style={styles.stopButtonText}>STOP FLOW SENSOR</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Start Time */}
                {startTime && (
                    <View style={styles.scheduleRow}>
                        <View style={styles.scheduleLabelContainer}>
                            <MaterialCommunityIcons
                                name="clock-outline"
                                size={22}
                                color="#1A5B9C"
                            />
                            <Text style={styles.scheduleLabel}>Start Time</Text>
                        </View>
                        <View style={styles.timeInputBox}>
                            <Text style={styles.timeInputText}>{formatTime(startTime)}</Text>
                        </View>
                    </View>
                )}

                {/* End Time + Running Time */}
                {endTime && (
                    <>
                        <View style={styles.scheduleRow}>
                            <View style={styles.scheduleLabelContainer}>
                                <MaterialCommunityIcons
                                    name="clock-outline"
                                    size={22}
                                    color="#1A5B9C"
                                />
                                <Text style={styles.scheduleLabel}>End Time</Text>
                            </View>
                            <View style={styles.timeInputBox}>
                                <Text style={styles.timeInputText}>{formatTime(endTime)}</Text>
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
                                <Text style={styles.scheduleLabel}>Running Time</Text>
                            </View>
                            <View style={styles.timeInputBox}>
                                <Text style={styles.timeInputText}>
                                    {duration !== null
                                        ? `${Math.floor(duration / 60)} min ${duration % 60} sec`
                                        : '--'}
                                </Text>
                            </View>
                        </View>
                    </>
                )}

                {/* Sensor Activity Log Card */}
                <View style={styles.card}>
                    <View style={styles.logHeader}>
                        <Text style={styles.cardTitle}>Sensor Activity Log</Text>

                        <TouchableOpacity style={styles.viewAllRow}>
                            <Text style={styles.viewAllText}>View All</Text>
                            <MaterialCommunityIcons
                                name="chevron-right"
                                size={20}
                                color="#0D9488"
                            />
                        </TouchableOpacity>
                    </View>

                    {activityLogs.map((log, index) => (
                        <React.Fragment key={log.id}>
                            <View style={styles.logRow}>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.logTime}>{log.time}</Text>
                                    <Text style={styles.logDuration}>{log.duration}</Text>
                                </View>

                                <View style={styles.logStatusContainer}>
                                    {log.isFlow ? (
                                        <MaterialCommunityIcons
                                            name="check-circle"
                                            size={18}
                                            color="#10B981"
                                            style={{ marginRight: 6 }}
                                        />
                                    ) : (
                                        <MaterialCommunityIcons
                                            name="close-circle"
                                            size={18}
                                            color="#9CA3AF"
                                            style={{ marginRight: 6 }}
                                        />
                                    )}

                                    <Text
                                        style={[
                                            styles.logStatusText,
                                            { color: log.isFlow ? '#10B981' : '#6B7280' },
                                        ]}
                                    >
                                        {log.status}
                                    </Text>
                                </View>
                            </View>

                            {index < activityLogs.length - 1 && (
                                <View style={styles.logDivider} />
                            )}
                        </React.Fragment>
                    ))}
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
        backgroundColor: '#10B981',
        marginRight: 6,
    },
    statusDotOff: {
        backgroundColor: '#6B7280',
    },
    statusTextGreen: {
        fontSize: 14,
        color: '#10B981',
        fontWeight: '500',
    },
    statusTextOff: {
        color: '#6B7280',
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
        paddingVertical: 12,
    },
    logTime: {
        fontSize: 14,
        fontWeight: '500',
        color: '#111827',
    },
    logDuration: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 3,
    },
    logStatusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logStatusText: {
        fontSize: 14,
        fontWeight: '500',
    },
    logDivider: {
        height: 1,
        backgroundColor: '#F3F4F6',
    },
});