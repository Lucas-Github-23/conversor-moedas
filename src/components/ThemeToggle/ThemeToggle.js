import React from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';
import styles from './ThemeToggle.module.css';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      className={styles.toggleButton}
      onClick={toggleTheme}
      whileTap={{ scale: 0.9 }}
      aria-label="Trocar tema"
    >
      {theme === 'light' ? <FaMoon /> : <FaSun />}
    </motion.button>
  );
};

export default ThemeToggle;
