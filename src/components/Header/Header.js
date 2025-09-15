import React from 'react';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Conversor de Moedas Global</h1>
      <ThemeToggle />
    </header>
  );
};

export default Header;
