import React from 'react';
import styles from './Loader.module.scss';

export interface LoaderProps {
  type?: 'spinner' | 'bar' | 'skeleton';
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  // Skeleton-specific props
  variant?: 'text' | 'rect' | 'circle';
  width?: string | number;
  height?: string | number;
  className?: string;
}

export const Loader: React.FC<LoaderProps> = ({
  type = 'spinner',
  size = 'md',
  color,
  variant = 'rect',
  width,
  height,
  className = '',
}) => {
  const loaderClasses = [
    styles.loader,
    styles[type],
    styles[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const style: React.CSSProperties = {};
  if (color && type !== 'skeleton') {
    style.color = color;
    if (type === 'bar') {
      style.backgroundColor = color;
    }
  }

  // Handle skeleton loading sizing
  if (type === 'skeleton') {
    const skeletonClasses = [
      styles.skeleton,
      styles[variant],
      styles.shimmer,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const skeletonStyle: React.CSSProperties = {
      width: width !== undefined ? (typeof width === 'number' ? `${width}px` : width) : undefined,
      height: height !== undefined ? (typeof height === 'number' ? `${height}px` : height) : undefined,
    };

    return (
      <div
        className={skeletonClasses}
        style={skeletonStyle}
        role="status"
        aria-label="Loading placeholder"
      />
    );
  }

  if (type === 'bar') {
    return (
      <div
        className={loaderClasses}
        style={style}
        role="status"
        aria-label="Loading..."
      >
        <div className={styles.barProgress} />
      </div>
    );
  }

  // Default spinner
  return (
    <div
      className={loaderClasses}
      style={style}
      role="status"
      aria-label="Loading..."
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
        <circle cx="12" cy="12" r="10" strokeDasharray="42" strokeDashoffset="14" />
      </svg>
    </div>
  );
};

export default Loader;
