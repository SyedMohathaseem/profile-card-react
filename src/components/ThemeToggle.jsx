/**
 * ThemeToggle Component
 * 
 * Provides a button to switch between light and dark theme modes.
 * Displays sun icon for light mode, moon icon for dark mode.
 * Includes smooth rotation animation on toggle.
 */

import { useState } from 'react';
import styles from '../styles/ThemeToggle.module.css';

const ThemeToggle = ({ darkMode, onToggle }) => {
  // State to trigger rotation animation
  const [isAnimating, setIsAnimating] = useState(false);

  /**
   * Handle toggle click with animation
   */
  const handleClick = () => {
    setIsAnimating(true);
    onToggle();
    
    // Reset animation state after animation completes
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <button 
      className={styles.toggleBtn}
      onClick={handleClick}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span className={`${styles.iconWrapper} ${isAnimating ? styles.rotating : ''}`}>
        {/* Sun icon for light mode, Moon icon for dark mode */}
        {darkMode ? '🌙' : '☀️'}
      </span>
    </button>
  );
};

export default ThemeToggle;
