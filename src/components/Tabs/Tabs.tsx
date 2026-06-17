import React, { useState, useRef } from 'react';
import styles from './Tabs.module.scss';

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  content: React.ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  defaultActiveTab?: string;
  variant?: 'underline' | 'pills';
  orientation?: 'horizontal' | 'vertical';
  className?: string;
  onTabChange?: (tabId: string) => void;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  defaultActiveTab,
  variant = 'underline',
  orientation = 'horizontal',
  className = '',
  onTabChange,
}) => {
  const [activeTabId, setActiveTabId] = useState(defaultActiveTab || tabs[0]?.id);
  const tabRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  const handleTabClick = (tabId: string) => {
    setActiveTabId(tabId);
    if (onTabChange) onTabChange(tabId);
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIndex = index;
    const isHorizontal = orientation === 'horizontal';

    if (isHorizontal) {
      if (e.key === 'ArrowRight') {
        nextIndex = index + 1 < tabs.length ? index + 1 : 0;
      } else if (e.key === 'ArrowLeft') {
        nextIndex = index - 1 >= 0 ? index - 1 : tabs.length - 1;
      }
    } else {
      if (e.key === 'ArrowDown') {
        nextIndex = index + 1 < tabs.length ? index + 1 : 0;
      } else if (e.key === 'ArrowUp') {
        nextIndex = index - 1 >= 0 ? index - 1 : tabs.length - 1;
      }
    }

    if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== index) {
      e.preventDefault();
      const nextTabId = tabs[nextIndex].id;
      setActiveTabId(nextTabId);
      tabRefs.current[nextTabId]?.focus();
      if (onTabChange) onTabChange(nextTabId);
    }
  };

  const containerClasses = [
    styles.container,
    styles[orientation],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const tabListClasses = [
    styles.tabList,
    styles[variant],
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={containerClasses}>
      <div
        role="tablist"
        aria-orientation={orientation}
        className={tabListClasses}
      >
        {tabs.map((tab, index) => {
          const isActive = tab.id === activeTabId;
          const tabClasses = [
            styles.tabButton,
            isActive ? styles.active : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <button
              key={tab.id}
              ref={(el) => { tabRefs.current[tab.id] = el; }}
              id={`tab-btn-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`tabpanel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              className={tabClasses}
              onClick={() => handleTabClick(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              {tab.icon && <span className={styles.tabIcon}>{tab.icon}</span>}
              <span className={styles.tabLabel}>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.tabContentPanel}>
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <div
              key={tab.id}
              id={`tabpanel-${tab.id}`}
              role="tabpanel"
              aria-labelledby={`tab-btn-${tab.id}`}
              className={`${styles.tabContent} ${isActive ? styles.activeContent : ''}`}
              hidden={!isActive}
            >
              {isActive && tab.content}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Tabs;
