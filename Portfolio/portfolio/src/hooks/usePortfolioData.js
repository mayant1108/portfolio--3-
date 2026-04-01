import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const usePortfolioData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_URL}/getone`);
        if (response.data.data) {
          setData(response.data.data);
        }
        setLoading(false);
      } catch (err) {
        console.error('Error fetching portfolio data:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const updateData = async (newData) => {
    try {
      const response = await axios.put(`${API_URL}/update`, newData);
      if (response.data.data) {
        setData(response.data.data);
      }
      return response.data;
    } catch (err) {
      console.error('Error updating portfolio data:', err);
      throw err;
    }
  };

  return { data, loading, error, updateData };
};

export default usePortfolioData;
