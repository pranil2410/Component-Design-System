import React, { useState, useRef, useEffect, useId } from 'react';
import styles from './Select.module.scss';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  label?: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  value,
  onChange,
  placeholder = 'Select an option',
  error,
  disabled = false,
  className = '',
  fullWidth = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const containerId = useId();
  const listboxId = `${containerId}-listbox`;
  const labelId = `${containerId}-label`;
  const errorId = `${containerId}-error`;

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionsRefs = useRef<(HTMLDivElement | null)[]>([]);

  const selectedOption = options.find((opt) => opt.value === value);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Sync focused index with selected option when dropdown opens
  useEffect(() => {
    if (isOpen) {
      const selectedIndex = options.findIndex((opt) => opt.value === value);
      setFocusedIndex(selectedIndex >= 0 ? selectedIndex : 0);
    } else {
      setFocusedIndex(-1);
    }
  }, [isOpen, value, options]);

  // Scroll active option into view when navigating via keyboard
  useEffect(() => {
    if (focusedIndex >= 0 && optionsRefs.current[focusedIndex]) {
      optionsRefs.current[focusedIndex]?.scrollIntoView({
        block: 'nearest',
      });
    }
  }, [focusedIndex]);

  const handleToggle = () => {
    if (disabled) return;
    setIsOpen((prev) => !prev);
  };

  const handleOptionClick = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else if (focusedIndex >= 0 && focusedIndex < options.length) {
          handleOptionClick(options[focusedIndex].value);
        }
        break;

      case 'Escape':
        e.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
        break;

      case 'ArrowDown':
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else {
          setFocusedIndex((prev) => (prev < options.length - 1 ? prev + 1 : prev));
        }
        break;

      case 'ArrowUp':
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else {
          setFocusedIndex((prev) => (prev > 0 ? prev - 1 : prev));
        }
        break;

      case 'Home':
        e.preventDefault();
        if (isOpen) setFocusedIndex(0);
        break;

      case 'End':
        e.preventDefault();
        if (isOpen) setFocusedIndex(options.length - 1);
        break;

      case 'Tab':
        // Let natural tab focus occur, just close the menu
        setIsOpen(false);
        break;

      default:
        break;
    }
  };

  const containerClasses = [
    styles.container,
    fullWidth ? styles.fullWidth : '',
    disabled ? styles.disabled : '',
    error ? styles.hasError : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={containerRef} className={containerClasses}>
      {label && (
        <label id={labelId} className={styles.label} onClick={() => triggerRef.current?.focus()}>
          {label}
        </label>
      )}
      <div className={styles.selectWrapper}>
        <button
          ref={triggerRef}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-labelledby={label ? `${labelId} ${containerId}-value` : undefined}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={`${styles.selectTrigger} ${isOpen ? styles.active : ''}`}
          onClick={handleToggle}
          onKeyDown={handleKeyDown}
          disabled={disabled}
        >
          <span id={`${containerId}-value`} className={selectedOption ? styles.valueText : styles.placeholderText}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <span className={styles.arrowIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </button>

        {isOpen && (
          <div
            id={listboxId}
            role="listbox"
            aria-labelledby={label ? labelId : undefined}
            aria-activedescendant={focusedIndex >= 0 ? `${containerId}-opt-${focusedIndex}` : undefined}
            className={`${styles.dropdownMenu} animate-fade-in`}
          >
            {options.length === 0 ? (
              <div className={styles.noOptions}>No options available</div>
            ) : (
              options.map((option, index) => {
                const isSelected = option.value === value;
                const isFocused = index === focusedIndex;

                return (
                  <div
                    key={option.value}
                    ref={(el) => { optionsRefs.current[index] = el; }}
                    id={`${containerId}-opt-${index}`}
                    role="option"
                    aria-selected={isSelected}
                    className={[
                      styles.optionItem,
                      isSelected ? styles.selected : '',
                      isFocused ? styles.focused : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    onClick={() => handleOptionClick(option.value)}
                    onMouseEnter={() => setFocusedIndex(index)}
                  >
                    <span className={styles.optionLabel}>{option.label}</span>
                    {isSelected && (
                      <span className={styles.checkMark} aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
      {error && (
        <p id={errorId} className={styles.errorMessage} role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default Select;
