import React, { createContext, useContext } from 'react';
import usePortfolioData from '../hooks/usePortfolioData';

const PortfolioContext = createContext();

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};

export const PortfolioProvider = ({ children }) => {
  const { data, loading, error, updateData } = usePortfolioData();

  return (
    <PortfolioContext.Provider value={{ data, loading, error, updateData }}>
      {children}
    </PortfolioContext.Provider>
  );
};
