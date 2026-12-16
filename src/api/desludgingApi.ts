import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
const BASE_URL = process.env.EXPO_PUBLIC_API_URL;


export const turnOnLevelSensor = async (
  levelSensorId: number,
  stageId: number
) => {
  try {
    const token = await AsyncStorage.getItem('accessToken');

    const response = await axios.post(
      `${BASE_URL}/equipment/level-sensor/${levelSensorId}/enable/`,
      {
        stage_id: stageId,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    console.log('Level Sensor ENABLE API Response:', response.data);

    return response.data;

  } catch (error: any) {
    console.log('Level Sensor ENABLE API Status:', error.response?.status);
    console.log('Level Sensor ENABLE API Error:', error.response?.data);
    console.log('Level Sensor ENABLE API Message:', error.message);

    throw error;
  }
};


export const turnOffLevelSensor = async (
  levelSensorId: number,
  stageId: number
) => {
  try {
    const token = await AsyncStorage.getItem('accessToken');

    const response = await axios.post(
      `${BASE_URL}/equipment/level-sensor/${levelSensorId}/disable/`,
      {
        stage_id: stageId,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    console.log('Level Sensor DISABLE API Response:', response.data);

    return response.data;

  } catch (error: any) {
    console.log('Level Sensor DISABLE API Status:', error.response?.status);
    console.log('Level Sensor DISABLE API Error:', error.response?.data);
    console.log('Level Sensor DISABLE API Message:', error.message);

    throw error;
  }
};