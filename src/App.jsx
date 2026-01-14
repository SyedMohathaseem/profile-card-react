/**
 * App Component - Main Application Entry Point
 * 
 * Manages global state for:
 * - User data from API
 * - Loading state
 * - Error state  
 * - Theme mode (dark/light)
 * 
 * Features:
 * - Fetches random user from randomuser.me API
 * - Persists last user in localStorage
 * - Theme toggle with data-theme attribute
 * - Error handling with retry option
 */

import { useState, useEffect } from 'react';
import UserCard from './components/UserCard';
import Loader from './components/Loader';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

// API endpoint for random user
const API_URL = 'https://randomuser.me/api/';

// localStorage key for persisting user data
const STORAGE_KEY = 'lastFetchedUser';

function App() {
  // =====================================================
  // State Management
  // =====================================================

  // User data state - initially null or from localStorage
  const [user, setUser] = useState(null);

  // Loading state - true while fetching
  const [loading, setLoading] = useState(true);

  // Error state - stores error message if fetch fails
  const [error, setError] = useState(null);

  // Theme mode state - check localStorage or prefer dark
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark';
  });

  // =====================================================
  // Effects
  // =====================================================

  /**
   * Effect: Apply theme to document
   * Updates data-theme attribute on HTML element
   */
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  /**
   * Effect: Load user data on initial mount
   * Checks localStorage first, then fetches new user if needed
   */
  useEffect(() => {
    const loadInitialUser = async () => {
      // Try to load from localStorage first
      const savedUser = localStorage.getItem(STORAGE_KEY);

      if (savedUser) {
        try {
          const parsedUser = JSON.parse(savedUser);
          setUser(parsedUser);
          setLoading(false);
          return;
        } catch (e) {
          // If parsing fails, fetch new user
          console.warn('Failed to parse saved user, fetching new one');
        }
      }

      // No saved user or parsing failed - fetch new user
      await fetchUser();
    };

    loadInitialUser();
  }, []);

  // =====================================================
  // API Functions
  // =====================================================

  /**
   * Fetch random user from API
   * Handles loading state, errors, and localStorage persistence
   */
  const fetchUser = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(API_URL);

      // Check if response is ok
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      const fetchedUser = data.results[0];

      // Update state with new user
      setUser(fetchedUser);

      // Save to localStorage for persistence
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fetchedUser));

    } catch (err) {
      console.error('Failed to fetch user:', err);
      setError(err.message || 'Failed to load user. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // Event Handlers
  // =====================================================

  /**
   * Toggle dark/light theme mode
   */
  const handleThemeToggle = () => {
    setDarkMode(prev => !prev);
  };

  /**
   * Refresh user - fetch new random user
   */
  const handleRefresh = () => {
    fetchUser();
  };

  // =====================================================
  // Render
  // =====================================================

  return (
    <div className="app">
      {/* Header with title and theme toggle */}
      <header className="app-header">
        <h1 className="app-title">User Profile Card</h1>
        <ThemeToggle darkMode={darkMode} onToggle={handleThemeToggle} />
      </header>

      {/* Main Content Area */}
      {loading ? (
        // Show skeleton loader while loading
        <Loader />
      ) : error ? (
        // Show error state with retry button
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h3 className="error-title">Oops! Something went wrong</h3>
          <p className="error-message">{error}</p>
          <button className="retry-btn" onClick={handleRefresh}>
            🔄 Try Again
          </button>
        </div>
      ) : user ? (
        // Show user card when data is available
        <UserCard
          user={user}
          onRefresh={handleRefresh}
          isRefreshing={loading}
        />
      ) : null}
    </div>
  );
}

export default App;
