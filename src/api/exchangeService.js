import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://api.frankfurter.app',
});

export const getCurrencies = async () => {
  try {
    const response = await apiClient.get('/currencies');
    return Object.keys(response.data);
  } catch (error) {
    console.error('Erro ao buscar moedas:', error);
    throw new Error('Não foi possível carregar a lista de moedas.');
  }
};

export const getConversion = async (amount, from, to) => {
  if (amount <= 0 || !from || !to) {
    return null;
  }
  if (from === to) {
    return amount;
  }
  try {
    const response = await apiClient.get(`/latest?amount=${amount}&from=${from}&to=${to}`);
    return response.data.rates[to];
  } catch (error) {
    console.error('Erro ao converter moeda:', error);
    throw new Error('A conversão falhou. Tente novamente mais tarde.');
  }
};
