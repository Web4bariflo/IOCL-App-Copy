import React, { useEffect, useState } from 'react';

import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Switch, } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import { router } from 'expo-router';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
    turnOnValve,
    turnOffValve,
    getEquipmentManualLogs,

} from '../../../../../api/inletApi';


export default function SolenoidScreen() {

    const [valveStartTime, setValveStartTime] = useState<string | null>(null);

    const [valveCloseTime, setValveCloseTime] = useState<string | null>(null);

    const [valveDuration, setValveDuration] = useState<number | null>(null);


    const [activityLogs, setActivityLogs] = useState<any[]>([]);

    const [logsLoading, setLogsLoading] = useState(false);

    const [logsError, setLogsError] = useState<string | null>(null);
    const [currentState, setCurrentState] = useState<'ON' | 'OFF' | null>('OFF');
    const [isValveControlEnabled, setIsValveControlEnabled] = useState(false);



    const handleOpenValve = async () => {
        try {
            const stageId = await AsyncStorage.getItem('selectedStageId');

            if (!stageId) {
                console.log('Stage ID not found');
                return;
            }

            const valveId = await AsyncStorage.getItem(
                'solenoidValveId'
            );

            if (!valveId) {
                console.log('Solenoid Valve ID not found');
                return;
            }

            console.log('Solenoid Valve ID:', valveId);

            const response = await turnOnValve(
                Number(valveId),
                Number(stageId)
            );

            console.log('Valve ON Response:', response);

            if (response.success) {
                setCurrentState(response.data.current_state);

                setValveStartTime(response.data.started_at);

                // Clear close information
                setValveCloseTime(null);
                setValveDuration(null);

                await fetchActivityLogs();
            }

        } catch (error) {
            console.error('Failed to open valve:', error);
        }
    };



    const handleCloseValve = async () => {
        try {
            const stageId = await AsyncStorage.getItem('selectedStageId');

            if (!stageId) {
                console.log('Stage ID not found');
                return;
            }

            const valveId = await AsyncStorage.getItem(
                'solenoidValveId'
            );

            if (!valveId) {
                console.log('Solenoid Valve ID not found');
                return;
            }

            const response = await turnOffValve(
                Number(valveId),
                Number(stageId)
            );

            console.log('Valve OFF Response:', response);

            if (response.success) {
                setCurrentState(response.data.current_state);

                setValveCloseTime(response.data.ended_at);

                setValveDuration(response.data.duration_seconds);

                // Clear open information
                setValveStartTime(null);

                await fetchActivityLogs();
            }

        } catch (error) {
            console.error('Failed to close valve:', error);
        }
    };


    const fetchActivityLogs = async () => {
        try {
            setLogsLoading(true);
            setLogsError(null);

            const stageId = await AsyncStorage.getItem('selectedStageId');
            const equipmentId = await AsyncStorage.getItem('solenoidValveId');

            if (!stageId || !equipmentId) {
                console.log('Stage ID or Solenoid Valve ID not found');
                setActivityLogs([]);
                return;
            }

            const response = await getEquipmentManualLogs(
                Number(equipmentId),
                Number(stageId)
            );

            console.log('Manual Logs:', response);

            if (response?.success && Array.isArray(response?.data)) {
                const latestLogs = [...response.data]
                    .sort(
                        (a: any, b: any) =>
                            new Date(b.created_at).getTime() -
                            new Date(a.created_at).getTime()
                    )
                    .slice(0, 5);

                setActivityLogs(latestLogs);
            } else {
                setActivityLogs([]);
            }

        } catch (error: any) {
            console.error('Failed to fetch activity logs:', error);
            setActivityLogs([]);
            setLogsError('Unable to load activity logs');
        } finally {
            setLogsLoading(false);
        }
    };



    useEffect(() => {
        fetchActivityLogs();
    }, []);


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


    const formatDuration = (seconds: number | null) => {
        if (seconds === null || seconds === undefined) {
            return '--';
        }

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        return `${minutes} min ${remainingSeconds} sec`;
    };



    return (

        <SafeAreaView style={styles.container}>

            {/* Header */}

            <View style={styles.header}>

                <TouchableOpacity style={styles.backButton} onPress={() => router.navigate('/inlet/wastewater/settings')}>

                    <MaterialCommunityIcons name="arrow-left" size={24} color="#1E3A8A" />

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
                                <View
                                    style={
                                        currentState === 'ON'
                                            ? styles.statusDotGreen
                                            : currentState === 'OFF'
                                                ? styles.statusDotRed
                                                : styles.statusDotGray
                                    }
                                />

                                <Text
                                    style={
                                        currentState === 'ON'
                                            ? styles.statusTextGreen
                                            : currentState === 'OFF'
                                                ? styles.statusTextRed
                                                : styles.statusTextGray
                                    }
                                >
                                    {currentState === 'ON'
                                        ? 'Connected'
                                        : currentState === 'OFF'
                                            ? 'Disconnected'
                                            : 'Unknown'}
                                </Text>
                            </View>
                        </View>

                        <View
                            style={[
                                styles.activeBadge,
                                currentState === 'OFF' && styles.inactiveBadge,
                                currentState === null && styles.unknownBadge,
                            ]}
                        >
                            <Text style={styles.activeBadgeText}>
                                {currentState === 'ON'
                                    ? 'ACTIVE'
                                    : currentState === 'OFF'
                                        ? 'INACTIVE'
                                        : 'UNKNOWN'}
                            </Text>
                        </View>
                    </View>
                </View>



                {/* <View style={styles.card}>
                    <Text style={styles.cardTitle}>Solenoid Valve 1</Text>
                    <Text style={styles.cardSubtitle}>Manual flow control</Text>

                    <View style={styles.actionButtonsContainer}>
                        <TouchableOpacity
                            style={styles.openButton}
                            onPress={handleOpenValve}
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
                            onPress={handleCloseValve}
                        >
                            <MaterialCommunityIcons
                                name="stop-circle-outline"
                                size={24}
                                color="#DC2626"
                            />
                            <Text style={styles.closeButtonText}>CLOSE VALVE</Text>
                        </TouchableOpacity>
                    </View>
                </View> */}

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Solenoid Valve 1</Text>
                    <Text style={styles.cardSubtitle}>Manual flow control</Text>

                    {/* Enable / Disable Switch */}
                    <View
                        style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginVertical: 8,
                        }}
                    >
                        <Text style={{ fontSize: 15, fontWeight: '600', color: '#111827' }}>
                            Enable Valve Control
                        </Text>

                        <Switch
                            value={isValveControlEnabled}
                            onValueChange={setIsValveControlEnabled}
                            trackColor={{ false: '#D1D5DB', true: '#0D9488' }}
                            thumbColor="#FFFFFF"
                        />
                    </View>

                    {/* Open and Close Buttons */}
                    <View
                        style={[
                            styles.actionButtonsContainer,
                            !isValveControlEnabled && { opacity: 0.4 },
                        ]}
                    >
                        <TouchableOpacity
                            style={styles.openButton}
                            onPress={handleOpenValve}
                            disabled={!isValveControlEnabled}
                        >
                            <Text style={styles.openButtonText}>OPEN VALVE</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={handleCloseValve}
                            disabled={!isValveControlEnabled}
                        >
                            <Text style={styles.closeButtonText}>CLOSE VALVE</Text>
                        </TouchableOpacity>
                    </View>
                </View>


                {/* Valve Schedule Card */}

                {/* Valve Schedule Card */}

                <View style={styles.card}>

                    <Text style={styles.cardTitle}>Valve Schedule</Text>

                    <Text style={styles.cardSubtitle}>Set the valve operating window</Text>


                    {/* Show ONLY after OPEN */}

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


                    {/* Show ONLY after CLOSE */}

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

                                            ? `${Math.floor(valveDuration / 60)} min ${valveDuration % 60} sec`

                                            : '--'}

                                    </Text>

                                </View>

                            </View>

                        </>

                    )}


                </View>


                <View style={styles.infoRow}>

                    <MaterialCommunityIcons name="information-outline" size={16} color="#6B7280" />

                    <Text style={styles.infoText}>Switch to Valve 2 to view its schedule and history.</Text>

                </View>



                {/* Valve Activity Log Card */}

                <View style={styles.card}>

                    {/* Header */}
                    <View style={styles.logHeader}>
                        <Text style={styles.cardTitle}>
                            Valve Activity Log
                        </Text>

                        <TouchableOpacity
                            style={styles.viewAllRow}
                            onPress={() => {
                                console.log('View All Activity Logs');
                            }}
                        >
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

                    {/* Loading */}
                    {logsLoading && (
                        <View style={styles.emptyLogContainer}>
                            <Text style={styles.emptyLogText}>
                                Loading activity logs...
                            </Text>
                        </View>
                    )}

                    {/* Error */}
                    {!logsLoading && logsError && (
                        <View style={styles.emptyLogContainer}>
                            <Text style={styles.errorLogText}>
                                {logsError}
                            </Text>
                        </View>
                    )}

                    {/* No Logs */}
                    {!logsLoading && !logsError && activityLogs.length === 0 && (
                        <View style={styles.emptyLogContainer}>
                            <MaterialCommunityIcons
                                name="history"
                                size={28}
                                color="#9CA3AF"
                            />

                            <Text style={styles.emptyLogText}>
                                No activity logs found
                            </Text>
                        </View>
                    )}

                    {/* Activity Logs Table */}
                    {!logsLoading && !logsError && activityLogs.length > 0 && (
                        <ScrollView horizontal showsHorizontalScrollIndicator={true}>
                            <View>

                                {/* Table Header */}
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

                                {/* Table Rows */}
                                {activityLogs.map((log: any) => (
                                    <View key={log.id} style={styles.tableRow}>

                                        {/* Start Time */}
                                        <Text style={styles.tableCell}>
                                            {formatDateTime(log.started_at)}
                                        </Text>

                                        {/* End Time */}
                                        <Text style={styles.tableCell}>
                                            {formatDateTime(log.ended_at)}
                                        </Text>

                                        {/* Duration */}
                                        <Text style={styles.tableCell}>
                                            {formatDuration(log.duration_seconds)}
                                        </Text>

                                        {/* Action Button */}
                                        <View style={styles.tableCellAction}>
                                            <TouchableOpacity
                                                style={styles.setButton}
                                                onPress={() => {
                                                    console.log('Selected Log:', log);
                                                    console.log('Selected Log ID:', log.id);
                                                }}
                                            >
                                                <Text style={styles.setButtonText}>
                                                    Set
                                                </Text>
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

        marginBottom: 8,

    },

    actionButtonsContainer: {

        flexDirection: 'row',

        gap: 12,

        marginTop: 4,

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

    saveButton: {

        backgroundColor: '#0D9488',

        borderRadius: 8,

        alignItems: 'center',

        justifyContent: 'center',

        paddingVertical: 14,

        marginTop: 16,

    },

    saveButtonText: {

        color: '#FFFFFF',

        fontWeight: '600',

        fontSize: 14,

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


    errorLogText: {
        fontSize: 13,
        color: '#DC2626',
        textAlign: 'center',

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


    tableHeader: {
        flexDirection: 'row',
        backgroundColor: '#F3F4F6',
        borderRadius: 6,
        paddingVertical: 12,
        alignItems: 'center',
    },

    tableHeaderText: {
        width: 120,
        fontSize: 12,
        fontWeight: '700',
        color: '#374151',
        textAlign: 'center',
    },

    tableRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
        paddingVertical: 12,
    },

    tableCell: {
        width: 120,
        fontSize: 12,
        color: '#4B5563',
        textAlign: 'center',
    },

    tableCellAction: {
        width: 120,
        alignItems: 'center',
        justifyContent: 'center',
    },

    setButton: {
        backgroundColor: '#0D9488',
        paddingHorizontal: 16,
        paddingVertical: 7,
        borderRadius: 6,
    },

    setButtonText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '600',
    },

    statusDotRed: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#EF4444',
        marginRight: 6,
    },

    statusDotGray: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#9CA3AF',
        marginRight: 6,
    },

    statusTextRed: {
        color: '#EF4444',
        fontSize: 13,
        fontWeight: '600',
    },

    statusTextGray: {
        color: '#9CA3AF',
        fontSize: 13,
        fontWeight: '600',
    },

    inactiveBadge: {
        backgroundColor: '#EF4444',
    },

    unknownBadge: {
        backgroundColor: '#9CA3AF',
    },
});