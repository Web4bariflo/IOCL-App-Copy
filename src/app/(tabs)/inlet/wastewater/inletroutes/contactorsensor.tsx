import React, { useCallback, useState } from 'react';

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

import { useFocusEffect } from '@react-navigation/native';

import {

  getSensors,

  getEquipmentManualLogs,

} from '../../../../../api/inletApi';


export default function ContactorSensorScreen() {

  const [activeTab, setActiveTab] = useState<'SENSOR 1' | 'SENSOR 2'>(

    'SENSOR 1'

  );




  // const [isPowerOn, setIsPowerOn] = useState(false);

  // const [sensor1Status, setSensor1Status] = useState('INACTIVE');

  // const [sensor2Status, setSensor2Status] = useState('INACTIVE');

  // const [sensor1Status, setSensor1Status] = useState('INACTIVE');

  // const [sensor2Status, setSensor2Status] = useState('INACTIVE')


  const [sensors, setSensors] = useState<any[]>([]);

  const [activeSensorCount, setActiveSensorCount] = useState(0);


  const [detectionLogs, setDetectionLogs] = useState<any[]>([]);

  const [logsLoading, setLogsLoading] = useState(false);

  const [logsError, setLogsError] = useState<string | null>(null);



  const fetchDetectionLogs = async () => {

    try {

      setLogsLoading(true);

      setLogsError(null);


      const stageId = await AsyncStorage.getItem('selectedStageId');


      if (!stageId) {

        console.log('Stage ID not found');

        return;

      }


      // SENSOR 1 = equipment ID 3

      // SENSOR 2 = equipment ID 4

      const sensorIdsString = await AsyncStorage.getItem(
        'contactorSensorIds'
      );

      if (!sensorIdsString) {
        console.log('Contactor Sensor IDs not found');
        setDetectionLogs([]);
        return;
      }

      const sensorIds = JSON.parse(sensorIdsString);

      const equipmentId =
        activeTab === 'SENSOR 1'
          ? sensorIds[0]
          : sensorIds[1];

      if (!equipmentId) {
        console.log('Sensor Equipment ID not found');
        setDetectionLogs([]);
        return;
      }

      console.log('Selected Sensor:', activeTab);
      console.log('Equipment ID:', equipmentId);


      console.log('Fetching Detection Logs');

      console.log('Equipment ID:', equipmentId);

      console.log('Stage ID:', Number(stageId));


      const response = await getEquipmentManualLogs(

        equipmentId,

        Number(stageId)

      );


      console.log('Detection Logs Response:', response);


      if (response?.success && Array.isArray(response?.data)) {

        const latestLogs = [...response.data]

          .sort(

            (a: any, b: any) =>

              new Date(b.created_at).getTime() -

              new Date(a.created_at).getTime()

          )

          .slice(0, 3);


        setDetectionLogs(latestLogs);

      } else {

        setDetectionLogs([]);

      }

    } catch (error: any) {

      console.error('Failed to fetch detection logs:', error);


      setDetectionLogs([]);

      setLogsError('Unable to load detection logs');

    } finally {

      setLogsLoading(false);

    }

  };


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


  // useFocusEffect(

  //   useCallback(() => {

  //     const loadSensors = async () => {

  //       try {

  //         const stageId = await AsyncStorage.getItem('selectedStageId');


  //         console.log('Selected Stage ID:', stageId);


  //         if (!stageId) {

  //           console.log('Stage ID not found');

  //           return;

  //         }


  //         // Call GET Sensors API

  //         const response = await getSensors(Number(stageId));


  //         console.log('Sensors API Response:', response);


  //         // Get sensors from API

  //         const sensorData = response.data || [];


  //         // Save sensors

  //         setSensors(sensorData);


  //         // Count ACTIVE sensors

  //         const activeCount = sensorData.filter(

  //           (sensor: any) => sensor.status === 'ACTIVE'

  //         ).length;


  //         setActiveSensorCount(activeCount);


  //         console.log('Total Sensors:', sensorData.length);

  //         console.log('Active Sensors:', activeCount);


  //       } catch (error) {

  //         console.error('Error fetching sensors:', error);

  //       }

  //     };


  //     loadSensors();

  //     fetchDetectionLogs();

  //   }, [activeTab])

  // );

  useFocusEffect(
    useCallback(() => {
      const loadSensors = async () => {
        try {
          const stageId = await AsyncStorage.getItem('selectedStageId');

          console.log('Selected Stage ID:', stageId);

          if (!stageId) {
            console.log('Stage ID not found');
            return;
          }

          // Call GET Sensors API
          const response = await getSensors(Number(stageId));

          console.log(
            'Sensors API Response:',
            JSON.stringify(response, null, 2)
          );

          // API returns sensors in response.sensors
          const sensorData = response?.sensors || [];

          // Save sensors
          setSensors(sensorData);

          // Count sensors whose current_state is ON
          const onlineSensorCount = sensorData.filter(
            (sensor: any) => sensor.current_state === 'ON'
          ).length;

          setActiveSensorCount(onlineSensorCount);

          console.log('Total Sensors:', sensorData.length);
          console.log('Online Sensors:', onlineSensorCount);

        } catch (error) {
          console.error('Error fetching sensors:', error);
        }
      };

      loadSensors();
      fetchDetectionLogs();
    }, [activeTab])
  );

  // const activeSensorCount = [

  // sensor1Status,

  // sensor2Status,

  // ].filter(status => status === 'ACTIVE').length;


  // const selectedSensorStatus =

  // activeTab === 'SENSOR 1'

  // ? sensor1Status

  // : sensor2Status;




  return (

    <SafeAreaView style={styles.container}>


      {/* ================= HEADER ================= */}

      <View style={styles.header}>

        <TouchableOpacity

          style={styles.backButton}

          onPress={() => router.navigate('/inlet/wastewater/settings')}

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


        {/* Empty space for alignment */}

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


              {/* <View style={styles.statusRow}>

<View

style={[

styles.statusDotGreen,

{

backgroundColor: isPowerOn

? '#10B981'

: '#9CA3AF',

},

]}

/>


<Text

style={[

styles.statusTextGreen,

{

color: isPowerOn

? '#10B981'

: '#6B7280',

},

]}

>

{isPowerOn ? 'Connected' : 'Offline'}

</Text>

</View>


<Text style={styles.statusSubtitle}>

{isPowerOn

? '2 sensors online'

: '2 sensors offline'}

</Text> */}


              {/* <View style={styles.statusRow}>

                <View

                  style={[

                    styles.statusDotGreen,

                    {

                      backgroundColor:

                        activeSensorCount > 0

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

                        activeSensorCount > 0

                          ? '#10B981'

                          : '#6B7280',

                    },

                  ]}

                >

                  {activeSensorCount > 0 ? 'Connected' : 'Offline'}

                </Text>

              </View> */}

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


              {/* <Text style={styles.statusSubtitle}>

                {activeSensorCount === 2

                  ? '2 sensors online'

                  : activeSensorCount === 1

                    ? '1 sensor online'

                    : '2 sensors offline'}

              </Text> */}

              <Text style={styles.statusSubtitle}>
                {activeSensorCount === 2
                  ? '2 sensors online'
                  : '2 sensors offline'}
              </Text>

            </View>

            {/* 

<View

style={[

styles.statusBadge,

{

backgroundColor: isPowerOn

? '#0D9488'

: '#F3F4F6',

},

]}

>

<Text

style={[

styles.statusBadgeText,

{

color: isPowerOn

? '#FFFFFF'

: '#6B7280',

},

]}

>

{isPowerOn ? 'ACTIVE' : 'OFF'}

</Text>

</View> */}


            {/* <View

              style={[

                styles.statusBadge,

                {

                  backgroundColor:

                    activeSensorCount > 0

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

                      activeSensorCount > 0

                        ? '#FFFFFF'

                        : '#6B7280',

                  },

                ]}

              >

                {activeSensorCount > 0 ? 'ACTIVE' : 'OFF'}

              </Text>

            </View> */}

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


        {/* ================= POWER CONTROL ================= */}

        {/* <View style={styles.card}>


<Text style={styles.cardTitle}>

Sensor Power Control

</Text>


<Text style={styles.cardSubtitle}>

Turn the selected sensor ON or OFF

</Text>


<TouchableOpacity

style={[

styles.powerButton,

isPowerOn && styles.powerButtonOn,

]}

onPress={() => setIsPowerOn(!isPowerOn)}

activeOpacity={0.8}

>

<MaterialCommunityIcons

name="power"

size={26}

color="#FFFFFF"

/>


<Text style={styles.powerButtonText}>

{isPowerOn ? 'POWER ON' : 'POWER OFF'}

</Text>

</TouchableOpacity>


</View> */}


        {/* ================= DETECTION LOG ================= */}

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


          {/* Loading */}

          {logsLoading && (

            <View style={styles.emptyLogContainer}>

              <Text style={styles.emptyLogText}>

                Loading detection logs...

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

          {!logsLoading &&

            !logsError &&

            detectionLogs.length === 0 && (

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


          {/* API Logs */}

          {!logsLoading &&

            !logsError &&

            detectionLogs.map((log, index) => {


              const isStarted = log.action === 'ON';


              // ON -> started_at

              // OFF -> ended_at

              const logTime = isStarted

                ? log.started_at

                : log.ended_at;


              return (

                <React.Fragment key={log.id}>


                  <View style={styles.logRow}>


                    <View style={{ flex: 1 }}>


                      <Text style={styles.logTime}>

                        {formatDateTime(logTime)}

                      </Text>


                      <Text style={styles.logStage}>

                        {log.stage?.name ?? '--'}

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


                  {/* Duration only for OFF */}

                  {!isStarted &&

                    log.duration_seconds !== null &&

                    log.duration_seconds !== undefined && (

                      <Text style={styles.logDuration}>

                        Duration:{' '}

                        {Math.floor(

                          log.duration_seconds / 60

                        )}{' '}

                        min{' '}

                        {log.duration_seconds % 60} sec

                      </Text>

                    )}


                  {index < detectionLogs.length - 1 && (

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


  /* ================= POWER CONTROL ================= */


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


  powerButton: {

    height: 48,

    backgroundColor: '#DC2626',

    borderRadius: 8,

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'center',

  },


  powerButtonOn: {

    backgroundColor: '#0D9488',

  },


  powerButtonText: {

    color: '#FFFFFF',

    fontSize: 14,

    fontWeight: '700',

    marginLeft: 8,

  },


  /* ================= LOG ================= */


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

});