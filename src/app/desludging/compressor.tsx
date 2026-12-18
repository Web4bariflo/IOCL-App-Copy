import React, { useState, useCallback, useRef } from 'react';
import { useFocusEffect } from '@react-navigation/native';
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
import AsyncStorage from '@react-native-async-storage/async-storage';
import { turnOnCompressor, turnOffCompressor, getCompressorManualLogs, } from '../../api/desludgingApi';

type OperationLog = {
    id: number;
    startTime: string;
    endTime: string;
    duration: string;
};

export default function CompressorScreen() {

    // =========================
    // COMPRESSOR STATES
    // =========================

    const [currentState, setCurrentState] =
        useState<'ON' | 'OFF' | null>(null);

    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [runningTime, setRunningTime] = useState('');

    const commandInProgress = useRef(false);
    const logsRequestId = useRef(0);

    const [manualLogs, setManualLogs] =
        useState<OperationLog[]>([]);

    // =========================
    // FORMAT TIME
    // =========================

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
        });
    };

    // =========================
    // FORMAT DURATION
    // =========================

    const formatDuration = (durationSeconds: number) => {

        const hours = Math.floor(durationSeconds / 3600);

        const minutes = Math.floor(
            (durationSeconds % 3600) / 60
        );

        const seconds = durationSeconds % 60;

        let durationText = '';

        if (hours > 0) {
            durationText += `${hours} hr `;
        }

        if (minutes > 0) {
            durationText += `${minutes} min `;
        }

        if (seconds > 0) {
            durationText += `${seconds} sec`;
        }

        return durationText.trim() || '0 sec';
    };

    // =========================================================
    // FETCH COMPRESSOR MANUAL LOGS
    // =========================================================

    const fetchManualLogs = useCallback(async () => {

        const requestId = ++logsRequestId.current;

        try {

            const stageId = await AsyncStorage.getItem(
                'desludgingStageId'
            );

            const compressorId = await AsyncStorage.getItem(
                'desludgingCompressorId'
            );

            if (!stageId || !compressorId) {
                console.log('Stage ID or Compressor ID not found');
                return;
            }

            const response = await getCompressorManualLogs(
                Number(compressorId),
                Number(stageId)
            );

            console.log(
                'Compressor Manual Logs Response:',
                response
            );

            if (requestId !== logsRequestId.current) {
                return;
            }

            if (response?.success) {

                // Update Compressor Current State
                const compressorState = response?.current_state;

                if (
                    compressorState === 'ON' ||
                    compressorState === 'OFF'
                ) {
                    setCurrentState(compressorState);
                }

                // Get latest 3 operation logs
                if (Array.isArray(response?.data)) {

                    const latestLogs: OperationLog[] = response.data
                        .slice(0, 3)
                        .map((log: any) => ({

                            id: log.id,

                            startTime: log.started_at
                                ? formatTime(new Date(log.started_at))
                                : '--',

                            endTime: log.ended_at
                                ? formatTime(new Date(log.ended_at))
                                : '--',

                            duration:
                                typeof log.duration_seconds === 'number'
                                    ? formatDuration(log.duration_seconds)
                                    : '--',

                        }));

                    setManualLogs(latestLogs);

                }

                console.log(
                    'Compressor Current State:',
                    compressorState
                );

            }

        } catch (error) {

            console.log(
                'Failed to fetch Compressor Manual Logs:',
                error
            );

        }

    }, []);

    // =========================================================
    // FETCH LOGS WHEN SCREEN OPENS OR REOPENS
    // =========================================================

    useFocusEffect(
        useCallback(() => {

            // Hide time card when opening the screen
            setStartTime('');
            setEndTime('');
            setRunningTime('');

            // Fetch latest status and operation logs
            fetchManualLogs();

            return () => {
                logsRequestId.current += 1;
            };

        }, [fetchManualLogs])
    );

    // =========================================================
    // START COMPRESSOR
    // =========================================================

    const handleStartCompressor = async () => {

        if (commandInProgress.current) {
            return;
        }

        try {

            commandInProgress.current = true;

            // Invalidate any older Manual Logs request
            logsRequestId.current += 1;

            const stageId = await AsyncStorage.getItem(
                'desludgingStageId'
            );

            const compressorId = await AsyncStorage.getItem(
                'desludgingCompressorId'
            );

            if (!stageId || !compressorId) {
                console.log('Stage ID or Compressor ID not found');
                return;
            }

            // Call Compressor ON API
            const response = await turnOnCompressor(
                Number(compressorId),
                Number(stageId)
            );

            console.log(
                'Compressor ON Response:',
                response
            );

            if (response?.success) {

                const data = response?.data;

                const compressorState = data?.current_state;

                // Update ON/OFF status
                if (
                    compressorState === 'ON' ||
                    compressorState === 'OFF'
                ) {
                    setCurrentState(compressorState);
                }

                if (compressorState === 'ON') {

                    // Clear End Time and Running Time
                    setEndTime('');
                    setRunningTime('');

                    // Set Start Time from backend
                    if (data?.started_at) {

                        setStartTime(
                            formatTime(new Date(data.started_at))
                        );

                    } else {

                        setStartTime('');

                    }

                }

                // Refresh latest 3 operation logs
                await fetchManualLogs();

            }

        } catch (error) {

            console.log(
                'Failed to start Compressor:',
                error
            );

        } finally {

            commandInProgress.current = false;

        }

    };
    // =========================================================
    // STOP COMPRESSOR
    // =========================================================

    const handleStopCompressor = async () => {

        if (commandInProgress.current) {
            return;
        }

        try {

            commandInProgress.current = true;

            // Invalidate any older Manual Logs request
            logsRequestId.current += 1;

            const stageId = await AsyncStorage.getItem(
                'desludgingStageId'
            );

            const compressorId = await AsyncStorage.getItem(
                'desludgingCompressorId'
            );

            if (!stageId || !compressorId) {
                console.log('Stage ID or Compressor ID not found');
                return;
            }

            // Call Compressor OFF API
            const response = await turnOffCompressor(
                Number(compressorId),
                Number(stageId)
            );

            console.log(
                'Compressor OFF Response:',
                response
            );

            if (response?.success) {

                const data = response?.data;

                const compressorState = data?.current_state;

                // Update ON/OFF status
                if (
                    compressorState === 'ON' ||
                    compressorState === 'OFF'
                ) {
                    setCurrentState(compressorState);
                }

                if (compressorState === 'OFF') {

                    // Clear Start Time
                    setStartTime('');

                    // Handle already OFF response
                    if (data?.command_status === 'ALREADY_OFF') {

                        setEndTime('');
                        setRunningTime('');

                        console.log('Compressor is already OFF');

                    } else {

                        // Set End Time from backend
                        setEndTime(
                            data?.ended_at
                                ? formatTime(new Date(data.ended_at))
                                : ''
                        );

                        // Set Running Time from backend
                        setRunningTime(
                            typeof data?.duration_seconds === 'number'
                                ? formatDuration(data.duration_seconds)
                                : ''
                        );

                    }

                }

                // Refresh latest 3 operation logs
                await fetchManualLogs();

            }

        } catch (error) {

            console.log(
                'Failed to stop Compressor:',
                error
            );

        } finally {

            commandInProgress.current = false;

        }

    };
    // =========================
    // SET OPERATION LOG
    // =========================

    const handleSetLog = (log: OperationLog) => {

        console.log('Selected Compressor Log:', log);

    };

    // =========================
    // UI
    // =========================

    return (
        <SafeAreaView style={styles.container}>

            {/* ================= HEADER ================= */}

            <View style={styles.header}>

                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() =>
                        router.canGoBack()
                            ? router.back()
                            : router.navigate('/desludging/settings')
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
                        Compressor
                    </Text>

                    <Text style={styles.headerSubtitle}>
                        Manual Control
                    </Text>

                </View>

                <View style={styles.backButton} />

            </View>

            <View style={styles.headerBorder} />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >

                {/* ================= COMPRESSOR STATUS ================= */}

                <View style={styles.card}>

                    <View style={styles.statusCardContent}>

                        <Image
                            source={require('@/assets/images/Compressor.png')}
                            style={styles.compressorLargeIcon}
                            resizeMode="contain"
                        />

                        <View style={styles.statusTextContainer}>

                            <Text style={styles.statusTitle}>
                                Compressor Status
                            </Text>

                            <View style={styles.statusRow}>

                                <View style={styles.statusDotGreen} />

                                <Text style={styles.statusTextGreen}>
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
                                styles.statusBadge,
                                currentState === 'ON'
                                    ? styles.onBadge
                                    : styles.offBadge,
                            ]}
                        >

                            <Text
                                style={[
                                    styles.statusBadgeText,
                                    currentState === 'ON'
                                        ? styles.onBadgeText
                                        : styles.offBadgeText,
                                ]}
                            >
                                {currentState ?? '--'}
                            </Text>

                        </View>

                    </View>

                </View>

                {/* ================= MANUAL CONTROL ================= */}

                <View style={styles.card}>

                    <Text style={styles.cardTitle}>
                        Manual Control
                    </Text>

                    <View style={styles.actionButtonsContainer}>

                        {/* START COMPRESSOR */}

                        <TouchableOpacity
                            style={styles.startButton}
                            onPress={handleStartCompressor}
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

                        {/* STOP COMPRESSOR */}

                        <TouchableOpacity
                            style={styles.stopButton}
                            onPress={handleStopCompressor}
                        >

                            <MaterialCommunityIcons
                                name="stop-circle-outline"
                                size={24}
                                color="#DC2626"
                            />

                            <Text style={styles.stopButtonText}>
                                STOP
                            </Text>

                        </TouchableOpacity>

                    </View>

                </View>

                {/* ================= START TIME CARD ================= */}

                {currentState === 'ON' && startTime !== '' && (

                    <View style={styles.card}>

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
                                    {startTime}
                                </Text>

                            </View>

                        </View>

                    </View>

                )}

                {/* ================= END TIME & RUNNING TIME CARD ================= */}

                {currentState === 'OFF' && endTime !== '' && (

                    <View style={styles.card}>

                        {/* END TIME */}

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
                                    {endTime}
                                </Text>

                            </View>

                        </View>

                        <View style={styles.divider} />

                        {/* RUNNING TIME */}

                        <View style={styles.scheduleRow}>

                            <View style={styles.scheduleLabelContainer}>

                                <MaterialCommunityIcons
                                    name="timer-outline"
                                    size={22}
                                    color="#1A5B9C"
                                />

                                <Text style={styles.scheduleLabel}>
                                    Running Time
                                </Text>

                            </View>

                            <View style={styles.timeInputBox}>

                                <Text style={styles.timeInputText}>
                                    {runningTime}
                                </Text>

                            </View>

                        </View>

                    </View>

                )}

                {/* ================= OPERATION LOG ================= */}

                <View style={styles.card}>

                    <View style={styles.logHeader}>

                        <Text style={styles.cardTitle}>
                            Operation Log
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

                    {/* ================= TABLE ================= */}

                    <View style={styles.tableContainer}>

                        {/* TABLE HEADER */}

                        <View style={styles.tableHeader}>

                            <Text style={styles.tableHeaderText}>
                                Start Time
                            </Text>

                            <Text style={styles.tableHeaderText}>
                                End Time
                            </Text>

                            <Text style={styles.tableHeaderText}>
                                Duration
                            </Text>

                            <Text style={styles.tableHeaderText}>
                                Action
                            </Text>

                        </View>

                        {/* TABLE BODY */}

                        {manualLogs.length === 0 ? (

                            <Text style={styles.emptyLogText}>
                                No operation logs available
                            </Text>

                        ) : (

                            manualLogs.map((log) => (

                                <View
                                    key={log.id}
                                    style={styles.tableRow}
                                >

                                    {/* START TIME */}

                                    <Text style={styles.tableCell}>
                                        {log.startTime}
                                    </Text>

                                    {/* END TIME */}

                                    <Text style={styles.tableCell}>
                                        {log.endTime}
                                    </Text>

                                    {/* DURATION */}

                                    <Text style={styles.tableCell}>
                                        {log.duration}
                                    </Text>

                                    {/* ACTION */}

                                    <View style={styles.actionCell}>

                                        <TouchableOpacity
                                            style={styles.setButton}
                                            onPress={() => handleSetLog(log)}
                                        >

                                            <Text style={styles.setButtonText}>
                                                SET
                                            </Text>

                                        </TouchableOpacity>

                                    </View>

                                </View>

                            ))

                        )}

                    </View>

                </View>

            </ScrollView>

        </SafeAreaView>
    );
}

// =========================================================
// STYLES
// =========================================================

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

    // ================= STATUS CARD =================

    statusCardContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    compressorLargeIcon: {
        width: 90,
        height: 90,
        marginRight: 12,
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

    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 4,
        borderWidth: 1,
    },

    onBadge: {
        backgroundColor: '#D1FAE5',
        borderColor: '#A7F3D0',
    },

    offBadge: {
        backgroundColor: '#F3F4F6',
        borderColor: '#E5E7EB',
    },

    statusBadgeText: {
        fontSize: 14,
        fontWeight: '600',
    },

    onBadgeText: {
        color: '#059669',
    },

    offBadgeText: {
        color: '#4B5563',
    },

    // ================= MANUAL CONTROL =================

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
        paddingHorizontal: 6,
    },

    startButtonText: {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 11,
        marginLeft: 4,
        flexShrink: 1,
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
        paddingHorizontal: 6,
    },

    stopButtonText: {
        color: '#DC2626',
        fontWeight: '600',
        fontSize: 11,
        marginLeft: 4,
        flexShrink: 1,
    },

    disabledButton: {
        opacity: 0.4,
    },

    // ================= TIME DETAILS =================

    timeDetailsContainer: {
        marginTop: 16,
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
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
        paddingHorizontal: 12,
        paddingVertical: 8,
        minWidth: 100,
        alignItems: 'center',
    },

    timeInputText: {
        fontSize: 13,
        color: '#4B5563',
        fontWeight: '500',
    },

    divider: {
        height: 1,
        backgroundColor: '#F3F4F6',
        marginVertical: 4,
    },

    // ================= OPERATION LOG =================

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

    // ================= TABLE =================

    tableContainer: {
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 8,
        overflow: 'hidden',
    },

    tableHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        paddingVertical: 12,
    },

    tableHeaderText: {
        flex: 1,
        fontSize: 12,
        fontWeight: '700',
        color: '#111827',
        textAlign: 'center',
    },

    tableRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
    },

    tableCell: {
        flex: 1,
        fontSize: 11,
        color: '#4B5563',
        textAlign: 'center',
        paddingHorizontal: 2,
    },

    actionCell: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },

    setButton: {
        backgroundColor: '#0D9488',
        paddingHorizontal: 14,
        paddingVertical: 7,
        borderRadius: 5,
    },

    setButtonText: {
        color: '#FFFFFF',
        fontSize: 11,
        fontWeight: '600',
    },

    emptyLogText: {
        fontSize: 13,
        color: '#6B7280',
        textAlign: 'center',
        paddingVertical: 20,
    },

});