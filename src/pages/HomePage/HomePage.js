import React from 'react';
import Header from '../../components/Header/Header';
import ConverterBox from '../../components/ConverterBox/ConverterBox';
import styles from './HomePage.module.css';

const HomePage = () => {
  return (
    <div className={styles.homePage}>
      <Header />
      <main className={styles.mainContent}>
        <ConverterBox />
      </main>
    </div>
  );
};

export default HomePage;
