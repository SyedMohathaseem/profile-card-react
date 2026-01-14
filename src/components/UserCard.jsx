/**
 * UserCard Component
 * 
 * Displays user profile information in a modern glassmorphism card.
 * Features:
 * - Profile image, name, email, phone, location
 * - Toggle to show/hide extra details (DOB, nationality, etc.)
 * - Refresh button to fetch new user
 * - Hover animations and smooth transitions
 */

import { useState } from 'react';
import styles from '../styles/UserCard.module.css';

const UserCard = ({ user, onRefresh, isRefreshing }) => {
    // State to control extra details visibility
    const [showDetails, setShowDetails] = useState(false);

    // Destructure user data for cleaner code
    const { name, email, phone, location, picture, login, dob, registered, nat } = user;

    // Format full name
    const fullName = `${name.first} ${name.last}`;

    // Format location
    const locationText = `${location.city}, ${location.country}`;

    // Format date of birth
    const dobDate = new Date(dob.date);
    const formattedDob = dobDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Format registration date
    const regDate = new Date(registered.date);
    const formattedRegDate = regDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    /**
     * Toggle extra details section
     */
    const handleToggleDetails = () => {
        setShowDetails(prev => !prev);
    };

    return (
        <div className={styles.card}>
            {/* Profile Section - Image, Name, Username */}
            <div className={styles.profileSection}>
                <div className={styles.imageWrapper}>
                    <img
                        src={picture.large}
                        alt={`${fullName}'s profile`}
                        className={styles.profileImage}
                    />
                </div>
                <h2 className={styles.userName}>{fullName}</h2>
                <span className={styles.userTag}>@{login.username}</span>
            </div>

            {/* Info Section - Contact & Location Details */}
            <div className={styles.infoSection}>
                {/* Email */}
                <div className={styles.infoRow}>
                    <span className={styles.infoIcon}>📧</span>
                    <span className={styles.infoText}>{email}</span>
                </div>

                {/* Phone */}
                <div className={styles.infoRow}>
                    <span className={styles.infoIcon}>📱</span>
                    <span className={styles.infoText}>{phone}</span>
                </div>

                {/* Location */}
                <div className={styles.infoRow}>
                    <span className={styles.infoIcon}>📍</span>
                    <span className={styles.infoText}>{locationText}</span>
                </div>

                {/* Street Address */}
                <div className={styles.infoRow}>
                    <span className={styles.infoIcon}>🏠</span>
                    <span className={styles.infoText}>
                        {location.street.number} {location.street.name}
                    </span>
                </div>
            </div>

            {/* Extra Details - Collapsible Section */}
            <div className={`${styles.extraDetails} ${showDetails ? styles.extraDetailsOpen : ''}`}>
                <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Date of Birth</span>
                    <span className={styles.detailValue}>{formattedDob}</span>
                </div>
                <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Age</span>
                    <span className={styles.detailValue}>{dob.age} years</span>
                </div>
                <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Nationality</span>
                    <span className={styles.detailValue}>{nat}</span>
                </div>
                <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Member Since</span>
                    <span className={styles.detailValue}>{formattedRegDate}</span>
                </div>
            </div>

            {/* Action Buttons */}
            <div className={styles.actions}>
                {/* Toggle Details Button */}
                <button
                    className={`${styles.btn} ${styles.btnSecondary}`}
                    onClick={handleToggleDetails}
                    aria-expanded={showDetails}
                >
                    {showDetails ? '👁️ Hide' : '👁️ Show'} Details
                </button>

                {/* Refresh User Button */}
                <button
                    className={`${styles.btn} ${styles.btnPrimary}`}
                    onClick={onRefresh}
                    disabled={isRefreshing}
                >
                    <span className={isRefreshing ? styles.spinning : ''}>🔄</span>
                    {isRefreshing ? 'Loading...' : 'New User'}
                </button>
            </div>
        </div>
    );
};

export default UserCard;
