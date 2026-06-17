import React from 'react';
import styles from './TokenCustomizer.module.scss';
import { useTheme } from '../context/ThemeContext';
import { RotateCcw, X } from 'lucide-react';
import { Button } from '../components/Button';

interface TokenCustomizerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TokenCustomizer: React.FC<TokenCustomizerProps> = ({ isOpen, onClose }) => {
  const { tokens, updateTokens, resetTokens } = useTheme();

  if (!isOpen) return null;

  const fontOptions = [
    { value: "'Inter', sans-serif", label: 'Inter (Sans)' },
    { value: "'Outfit', sans-serif", label: 'Outfit (Modern)' },
    { value: "'Roboto', sans-serif", label: 'Roboto (Clean)' },
    { value: "'SF Mono', monospace", label: 'SF Mono (Technical)' },
  ];

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`${styles.panel} animate-fade-in`}>
        {/* Header */}
        <div className={styles.header}>
          <div>
            <h3 className={styles.title}>Token Customizer</h3>
            <p className={styles.subtitle}>Customize global variables in real-time</p>
          </div>
          <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close panel">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className={styles.content}>
          {/* Primary color picker */}
          <div className={styles.settingGroup}>
            <label className={styles.settingLabel}>Primary Brand Color</label>
            <div className={styles.colorPickerWrapper}>
              <input
                type="color"
                value={tokens.primaryColor}
                onChange={(e) => updateTokens({ primaryColor: e.target.value })}
                className={styles.colorPicker}
              />
              <input
                type="text"
                value={tokens.primaryColor}
                onChange={(e) => updateTokens({ primaryColor: e.target.value })}
                className={styles.colorInput}
              />
            </div>
            <p className={styles.settingDesc}>Controls primary buttons, links, active selections.</p>
          </div>

          {/* Secondary color picker */}
          <div className={styles.settingGroup}>
            <label className={styles.settingLabel}>Secondary Accent Color</label>
            <div className={styles.colorPickerWrapper}>
              <input
                type="color"
                value={tokens.secondaryColor}
                onChange={(e) => updateTokens({ secondaryColor: e.target.value })}
                className={styles.colorPicker}
              />
              <input
                type="text"
                value={tokens.secondaryColor}
                onChange={(e) => updateTokens({ secondaryColor: e.target.value })}
                className={styles.colorInput}
              />
            </div>
            <p className={styles.settingDesc}>Controls focus rings, badges, second-level buttons.</p>
          </div>

          {/* Border Radius Slider */}
          <div className={styles.settingGroup}>
            <div className={styles.settingHeader}>
              <label className={styles.settingLabel}>Border Radius Base</label>
              <span className={styles.settingValue}>{tokens.borderRadius}</span>
            </div>
            <input
              type="range"
              min="0"
              max="24"
              value={parseInt(tokens.borderRadius, 10) || 0}
              onChange={(e) => updateTokens({ borderRadius: `${e.target.value}px` })}
              className={styles.slider}
            />
            <div className={styles.sliderTicks}>
              <span>0px (Sharp)</span>
              <span>12px</span>
              <span>24px (Round)</span>
            </div>
            <p className={styles.settingDesc}>Scales card roundness, button corners, input borders.</p>
          </div>

          {/* Font Family Selector */}
          <div className={styles.settingGroup}>
            <label className={styles.settingLabel}>Global Font Family</label>
            <select
              value={tokens.fontFamily}
              onChange={(e) => updateTokens({ fontFamily: e.target.value })}
              className={styles.fontSelect}
            >
              {fontOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <p className={styles.settingDesc}>Injects selected font weight properties to app body.</p>
          </div>
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          <Button
            variant="outline"
            leftIcon={<RotateCcw size={16} />}
            onClick={resetTokens}
            className={styles.resetBtn}
          >
            Reset Defaults
          </Button>
          <Button variant="primary" onClick={onClose}>
            Apply Tokens
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TokenCustomizer;
