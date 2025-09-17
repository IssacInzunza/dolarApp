import api from './index';

export default async function fetchDolar() {
  try {
    const response = await api.get('/v1/cotizaciones/usd');
    return response.data;
  } catch (error) {
    console.error('Error fetching dollar data:', error);
    throw error;
  }
};
