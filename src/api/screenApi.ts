import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
const BASE_URL = process.env.EXPO_PUBLIC_API_URL;


export const getStageEquipments = async (stageId: number) => {
  try {
    const token = await AsyncStorage.getItem('accessToken');

    const response = await axios.get(
      `${BASE_URL}/treatment-process/stages/${stageId}/equipments/`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error('Error fetching treatment stages:', error);
    throw error;
  }
};

export const turnOnMotor = async (
  motorId: number,
  stageId: number,
  confirmWithoutValve: boolean = false
) => {
  try {
    const token = await AsyncStorage.getItem('accessToken');

    const response = await axios.post(
      `${BASE_URL}/equipment/pump/${motorId}/on/`,
      {
        stage_id: stageId,
        ...(confirmWithoutValve && {
          confirm_without_valve: true,
        }),
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log('Motor ON API Response:', response.data);

    return response.data;

  } catch (error: any) {
    console.log('Motor ON API Status:', error.response?.status);
    console.log('Motor ON API Error:', error.response?.data);
    console.log('Motor ON API Message:', error.message);

    throw error;
  }
};

export const turnOffMotor = async (motorId: number, stageId: number) => {

  try {

    const token = await AsyncStorage.getItem('accessToken');


    const response = await axios.post(

      `${BASE_URL}/equipment/pump/${motorId}/off/`,

      {

        stage_id: stageId,

      },

      {

        headers: {

          Authorization: `Bearer ${token}`,

        },

      }

    );


    console.log('Motor OFF API Response:', response.data);
    return response.data;

  } catch (error: any) {
    console.log('Motor OFF API Status:', error.response?.status);
    console.log('Motor OFF API Error:', error.response?.data);
    console.log('Motor OFF API Message:', error.message);

    throw error;

  }
};

export const getEquipmentManualLogs = async (equipmentId: number, stageId: number) => {

  try {

    const token = await AsyncStorage.getItem('accessToken');
    const response = await axios.get(

      `${BASE_URL}/equipment/manual-logs/${equipmentId}/`,

      {

        params: {

          stage_id: stageId,

        },

        headers: {

          Authorization: `Bearer ${token}`,

        },

      }

    );


    console.log('Equipment Manual Logs Response:', response.data);


    return response.data;

  } catch (error: any) {

    console.log(

      'Equipment Manual Logs API Status:',

      error.response?.status

    );


    console.log(

      'Equipment Manual Logs API Error:',

      error.response?.data

    );


    console.log(

      'Equipment Manual Logs API Message:',

      error.message

    );


    throw error;

  }

};