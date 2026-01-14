/**
 * Loader Component - Skeleton Loader
 * 
 * Displays a skeleton placeholder that mimics the UserCard layout.
 * Uses shimmer animation for a premium loading experience.
 * Better UX than a simple spinner as it shows content structure.
 */

import styles from '../styles/Loader.module.css';

const Loader = () => {
    return (
        <div className={styles.skeletonCard}>
            {/* Profile Section Skeleton */}
            <div className={styles.profileSection}>
                {/* Avatar placeholder */}
                <div className={`${styles.skeleton} ${styles.skeletonAvatar}`}></div>
                {/* Name placeholder */}
                <div className={`${styles.skeleton} ${styles.skeletonName}`}></div>
                {/* Tag placeholder */}
                <div className={`${styles.skeleton} ${styles.skeletonTag}`}></div>
            </div>

            {/* Info Section Skeleton */}
            <div className={styles.infoSection}>
                {/* Generate 4 info row placeholders */}
                {[...Array(4)].map((_, index) => (
                    <div key={index} className={styles.skeletonRow}>
                        <div className={`${styles.skeleton} ${styles.skeletonIcon}`}></div>
                        <div className={`${styles.skeleton} ${styles.skeletonText}`}></div>
                    </div>
                ))}
            </div>

            {/* Actions Section Skeleton */}
            <div className={styles.actionsSection}>
                <div className={`${styles.skeleton} ${styles.skeletonBtn}`}></div>
                <div className={`${styles.skeleton} ${styles.skeletonBtn}`}></div>
            </div>
        </div>
    );
};

export default Loader;
