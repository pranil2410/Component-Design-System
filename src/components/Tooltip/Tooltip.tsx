import React, { useState } from 'react';
import styles from './Tooltip.module.scss';

export interface TooltipProps {
  content: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  children: React.ReactElement;
  delay?: number;
}

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  position = 'top',
  children,
  delay = 200,
}) => {
  const [active, setActive] = useState(false);
  let timeout: NodeJS.Timeout;

  const showTip = () => {
    timeout = setTimeout(() => {
      setActive(true);
    }, delay);
  };

  const hideTip = () => {
    clearInterval(timeout);
    setActive(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setActive(false);
    }
  };

  // Clone children to inject event handlers for focus/hover triggers
  const trigger = React.cloneElement(children as React.ReactElement<any>, {
    onMouseEnter: showTip,
    onMouseLeave: hideTip,
    onFocus: showTip,
    onBlur: hideTip,
    onKeyDown: handleKeyDown,
    'aria-describedby': active ? 'tooltip-content' : undefined,
  });

  return (
    <div className={styles.tooltipWrapper}>
      {trigger}
      {active && (
        <div
          id="tooltip-content"
          role="tooltip"
          className={[styles.tooltipTip, styles[position]].join(' ')}
        >
          {content}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
