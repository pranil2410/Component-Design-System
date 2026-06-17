import React from 'react';
import styles from './Breadcrumbs.module.scss';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  className?: string;
  onItemClick?: (e: React.MouseEvent, item: BreadcrumbItem) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  separator = '/',
  className = '',
  onItemClick,
}) => {
  const handleItemClick = (e: React.MouseEvent, item: BreadcrumbItem) => {
    if (onItemClick) {
      e.preventDefault();
      onItemClick(e, item);
    }
  };

  return (
    <nav className={`${styles.breadcrumbs} ${className}`} aria-label="Breadcrumb">
      <ol className={styles.container}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.label} className={styles.crumbItem}>
              {/* Render separator before item except first */}
              {index > 0 && (
                <span className={styles.separator} aria-hidden="true">
                  {separator}
                </span>
              )}

              {isLast ? (
                <span className={styles.current} aria-current="page">
                  {item.icon && <span className={styles.itemIcon}>{item.icon}</span>}
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href || '#'}
                  className={styles.link}
                  onClick={(e) => handleItemClick(e, item)}
                >
                  {item.icon && <span className={styles.itemIcon}>{item.icon}</span>}
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
