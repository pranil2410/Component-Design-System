import React, { useState } from 'react';
import styles from './Accordion.module.scss';

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultExpanded?: string[];
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
  defaultExpanded = [],
  className = '',
}) => {
  const [expandedIds, setExpandedIds] = useState<string[]>(defaultExpanded);

  const handleToggle = (itemId: string) => {
    setExpandedIds((prev) => {
      const isExpanded = prev.includes(itemId);
      
      if (allowMultiple) {
        return isExpanded ? prev.filter((id) => id !== itemId) : [...prev, itemId];
      } else {
        return isExpanded ? [] : [itemId];
      }
    });
  };

  return (
    <div className={`${styles.accordion} ${className}`}>
      {items.map((item) => {
        const isExpanded = expandedIds.includes(item.id);
        
        return (
          <div
            key={item.id}
            className={[
              styles.accordionItem,
              isExpanded ? styles.expanded : '',
              item.disabled ? styles.disabled : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <h3 className={styles.header}>
              <button
                type="button"
                className={styles.trigger}
                onClick={() => !item.disabled && handleToggle(item.id)}
                aria-expanded={isExpanded}
                aria-controls={`accordion-panel-${item.id}`}
                id={`accordion-trigger-${item.id}`}
                disabled={item.disabled}
              >
                <span className={styles.titleText}>{item.title}</span>
                <span className={styles.chevronIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </button>
            </h3>
            
            <div
              id={`accordion-panel-${item.id}`}
              role="region"
              aria-labelledby={`accordion-trigger-${item.id}`}
              className={styles.panel}
              hidden={!isExpanded}
            >
              <div className={styles.panelContent}>{item.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
