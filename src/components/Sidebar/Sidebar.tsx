import React from 'react';
import styles from './Sidebar.module.scss';

export interface SidebarItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  active?: boolean;
  category?: string;
}

export interface SidebarProps {
  items: SidebarItem[];
  onItemClick: (item: SidebarItem) => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  collapsible?: boolean;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

export const Sidebar: React.FC<SidebarProps> = ({
  items,
  onItemClick,
  collapsed = false,
  onToggleCollapse,
  collapsible = true,
  header,
  footer,
}) => {
  // Group items by category
  const categories: { [key: string]: SidebarItem[] } = {};
  const uncategorized: SidebarItem[] = [];

  items.forEach((item) => {
    if (item.category) {
      if (!categories[item.category]) {
        categories[item.category] = [];
      }
      categories[item.category].push(item);
    } else {
      uncategorized.push(item);
    }
  });

  const renderItem = (item: SidebarItem) => {
    const itemClasses = [
      styles.sidebarItem,
      item.active ? styles.active : '',
      collapsed ? styles.itemCollapsed : '',
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <button
        key={item.id}
        type="button"
        className={itemClasses}
        onClick={() => onItemClick(item)}
        aria-selected={item.active}
        role="tab"
      >
        {item.icon && <span className={styles.itemIcon}>{item.icon}</span>}
        {!collapsed && <span className={styles.itemLabel}>{item.label}</span>}
        {collapsed && (
          <div className={styles.tooltip} aria-hidden="true">
            {item.label}
          </div>
        )}
      </button>
    );
  };

  const sidebarClasses = [
    styles.sidebar,
    collapsed ? styles.collapsed : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <aside className={sidebarClasses} aria-label="Sidebar Navigation">
      {/* Header Area */}
      {header && <div className={styles.header}>{header}</div>}

      {/* Collapse Button */}
      {collapsible && onToggleCollapse && (
        <button
          type="button"
          className={styles.collapseBtn}
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className={collapsed ? styles.rotate180 : ''}
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
      )}

      {/* Navigation Body */}
      <div className={styles.navigationBody}>
        {/* Uncategorized items first */}
        {uncategorized.length > 0 && (
          <div className={styles.group}>
            {uncategorized.map(renderItem)}
          </div>
        )}

        {/* Categorized groups */}
        {Object.entries(categories).map(([categoryName, groupItems]) => (
          <div key={categoryName} className={styles.group}>
            {!collapsed && <h5 className={styles.groupHeading}>{categoryName}</h5>}
            {collapsed && <div className={styles.groupDivider} />}
            <div className={styles.groupItems}>
              {groupItems.map(renderItem)}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Area */}
      {footer && <div className={styles.footer}>{footer}</div>}
    </aside>
  );
};

export default Sidebar;
