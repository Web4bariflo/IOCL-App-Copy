import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
    turnOnFlowSensor,
    turnOffFlowSensor,
    getEquipmentManualLogs,
} from '../../../../../api/inletApi';

export default function FlowSensorScreen() {
    const [currentState, setCurrentState] = useState<'ON' | 'OFF'>('OFF');
    const [startTime, setStartTime] = useState<string | null>(null);
    const [endTime, setEndTime] = useState<string | null>(null);
    const [duration, setDuration] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);
    const [activityLogs, setActivityLogs] = useState<any[]>([]);
    const [logsLoading, setLogsLoading] = useState(false);
    const [logsError, setLogsError] = useState<string | null>(null);
    const [isFlowSensorControlEnabled, setIsFlowSensorControlEnabled] = useState(false);


    const handleStart = async () => {
        try {
            setLoading(true);

            const flowSensorId = await AsyncStorage.getItem('flowSensorId');
            const stageId = await AsyncStorage.getItem('selectedStageId');

            if (!flowSensorId || !stageId) {
                console.log('Flow Sensor ID or Stage ID not found.');
                return;
            }

            const response = await turnOnFlowSensor(
                Number(flowSensorId),
                Number(stageId)
            );

            console.log('Flow Sensor Start Response:', response);

            if (response.success) {
                setCurrentState(response.data.current_state);
                setStartTime(response.data.started_at);
                setEndTime(null);
                setDuration(null);

                await fetchActivityLogs();
            }
        } catch (error: any) {
            console.log(
                'Flow Sensor Start Error:',
                error.response?.data || error.message
            );
        } finally {
            setLoading(false);
        }
    };

    const handleStop = async () => {
        try {
            setLoading(true);

            const flowSensorId = await AsyncStorage.getItem('flowSensorId');
            const stageId = await AsyncStorage.getItem('selectedStageId');

            if (!flowSensorId || !stageId) {
                console.log('Flow Sensor ID or Stage ID not found.');
                return;
            }

            const response = await turnOffFlowSensor(
                Number(flowSensorId),
                Number(stageId)
            );

            console.log('Flow Sensor Stop Response:', response);

            if (response.success) {
                setCurrentState(response.data.current_state);
                setStartTime(null);
                setEndTime(response.data.ended_at);
                setDuration(response.data.duration_seconds);

                await fetchActivityLogs();
            }

        } catch (error: any) {
            console.log(
                'Flow Sensor Stop Error:',
                error.response?.data || error.message
            );
        } finally {
            setLoading(false);
        }
    };


    const fetchActivityLogs = async () => {
        try {
            setLogsLoading(true);
            setLogsError(null);

            const flowSensorId = await AsyncStorage.getItem('flowSensorId');
            const stageId = await AsyncStorage.getItem('selectedStageId');

            if (!flowSensorId || !stageId) {
                console.log('Flow Sensor ID or Stage ID not found');
                setActivityLogs([]);
                return;
            }

            const response = await getEquipmentManualLogs(
                Number(flowSensorId),
                Number(stageId)
            );

            console.log('Flow Sensor Manual Logs:', response);

            if (response.success) {

                // 1. Update current sensor status
                setCurrentState(response.current_state);

                // 2. Restore latest execution details
                const latestLog = response.data?.[0];

                if (latestLog) {
                    if (latestLog.is_running) {
                        setStartTime(latestLog.started_at);
                        setEndTime(null);
                        setDuration(null);
                    } else {
                        setStartTime(null);
                        setEndTime(latestLog.ended_at);
                        setDuration(latestLog.duration_seconds);
                    }
                }

                // 3. Update activity logs
                if (Array.isArray(response.data)) {
                    const sortedLogs = [...response.data].sort(
                        (a, b) =>
                            new Date(b.created_at).getTime() -
                            new Date(a.created_at).getTime()
                    );

                    setActivityLogs(sortedLogs.slice(0, 5));
                } else {
                    setActivityLogs([]);
                }

            } else {
                setActivityLogs([]);
            }
        } catch (error: any) {
            console.log(
                'Failed to fetch Flow Sensor logs:',
                error.response?.data || error.message
            );

            setActivityLogs([]);
            setLogsError('Unable to load activity logs');
        } finally {
            setLogsLoading(false);
        }
    };

    useEffect(() => {
        fetchActivityLogs();
    }, []);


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
                                    {currentState === 'ON' ? 'Running' : 'Ready'}
                                </Text>
                            </View>

                            <Text style={styles.statusSubtitle}>1 sensor</Text>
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

                {/* Manual Control Card */}
                {/* <View style={styles.card}>
                    <Text style={styles.cardTitle}>Manual Control</Text>

                    <View style={styles.actionButtonsContainer}>
                        <TouchableOpacity
                            style={[
                                styles.startButton,
                                loading && { opacity: 0.6 },
                            ]}
                            onPress={handleStart}
                            disabled={loading || currentState === 'ON'}
                        >
                            <MaterialCommunityIcons
                                name="power"
                                size={24}
                                color="#FFFFFF"
                            />
                            <Text style={styles.startButtonText}>
                                START
                            </Text>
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
                            <Text style={styles.stopButtonText}>STOP</Text>
                        </TouchableOpacity>
                    </View>
                </View> */}


                {/* Manual Control Card */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Manual Control</Text>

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
                            Enable Flow Sensor Control
                        </Text>

                        <Switch
                            value={isFlowSensorControlEnabled}
                            onValueChange={setIsFlowSensorControlEnabled}
                            trackColor={{ false: '#D1D5DB', true: '#0D9488' }}
                            thumbColor="#FFFFFF"
                        />
                    </View>

                    {/* Start / Stop Buttons */}
                    <View
                        style={[
                            styles.actionButtonsContainer,
                            !isFlowSensorControlEnabled && { opacity: 0.4 },
                        ]}
                    >
                        <TouchableOpacity
                            style={[
                                styles.startButton,
                                loading && { opacity: 0.6 },
                            ]}
                            onPress={handleStart}
                            disabled={
                                !isFlowSensorControlEnabled ||
                                loading ||
                                currentState === 'ON'
                            }
                        >
                            <MaterialCommunityIcons
                                name="power"
                                size={24}
                                color="#FFFFFF"
                            />
                            <Text style={styles.startButtonText}>START</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.stopButton}
                            onPress={handleStop}
                            disabled={!isFlowSensorControlEnabled || loading || currentState === 'OFF'}
                        >
                            <MaterialCommunityIcons
                                name="stop-circle-outline"
                                size={24}
                                color="#DC2626"
                            />
                            <Text style={styles.stopButtonText}>STOP</Text>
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
                    </View>

                    {/* Loading */}
                    {logsLoading && (
                        <Text style={styles.emptyLogText}>
                            Loading activity logs...
                        </Text>
                    )}

                    {/* Error */}
                    {!logsLoading && logsError && (
                        <Text style={styles.errorLogText}>
                            {logsError}
                        </Text>
                    )}

                    {/* No Data */}
                    {!logsLoading && !logsError && activityLogs.length === 0 && (
                        <Text style={styles.emptyLogText}>
                            No activity logs found
                        </Text>
                    )}

                    {/* Activity Log Table */}
                    {!logsLoading && !logsError && activityLogs.length > 0 && (
                        <ScrollView horizontal showsHorizontalScrollIndicator={true}>
                            <View>

                                {/* Table Header */}
                                <View style={styles.tableHeader}>
                                    <Text style={styles.tableHeaderText}>Start Time</Text>
                                    <Text style={styles.tableHeaderText}>End Time</Text>
                                    <Text style={styles.tableHeaderText}>Duration</Text>
                                    <Text style={styles.tableHeaderText}>Action</Text>
                                </View>

                                {/* Table Rows */}
                                {activityLogs.map((log: any) => (
                                    <View key={log.id} style={styles.tableRow}>

                                        {/* Start Time */}
                                        <Text style={styles.tableCell}>
                                            {log.started_at
                                                ? new Date(log.started_at).toLocaleTimeString([], {
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                })
                                                : '--'}
                                        </Text>

                                        {/* End Time */}
                                        <Text style={styles.tableCell}>
                                            {log.ended_at
                                                ? new Date(log.ended_at).toLocaleTimeString([], {
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                })
                                                : '--'}
                                        </Text>

                                        {/* Duration */}
                                        <Text style={styles.tableCell}>
                                            {log.duration_seconds !== null &&
                                                log.duration_seconds !== undefined
                                                ? `${Math.floor(log.duration_seconds / 60)} min ${log.duration_seconds % 60} sec`
                                                : '--'}
                                        </Text>

                                        {/* Action */}
                                        <View style={styles.tableActionCell}>
                                            <TouchableOpacity
                                                style={styles.setButton}
                                                onPress={() => {
                                                    console.log('Selected Flow Sensor Log:', log);
                                                    console.log('Selected Log ID:', log.id);
                                                }}
                                            >
                                                <Text style={styles.setButtonText}>SET</Text>
                                            </TouchableOpacity>
                                        </View>

                                    </View>
                                ))}

                            </View>
                        </ScrollView>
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

    tableHeader: {
        flexDirection: 'row',
        backgroundColor: '#F3F4F6',
        paddingVertical: 12,
        borderRadius: 6,
    },

    tableHeaderText: {
        width: 105,
        fontSize: 12,
        fontWeight: '700',
        color: '#374151',
        textAlign: 'center',
    },

    tableRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },

    tableCell: {
        width: 105,
        fontSize: 12,
        color: '#4B5563',
        textAlign: 'center',
    },

    tableActionCell: {
        width: 105,
        alignItems: 'center',
    },

    setButton: {
        backgroundColor: '#0D9488',
        paddingHorizontal: 16,
        paddingVertical: 7,
        borderRadius: 5,
    },

    setButtonText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
    },

    emptyLogText: {
        fontSize: 13,
        color: '#6B7280',
        textAlign: 'center',
        paddingVertical: 15,
    },

    errorLogText: {
        fontSize: 13,
        color: '#DC2626',
        textAlign: 'center',
        paddingVertical: 15,
    },
});