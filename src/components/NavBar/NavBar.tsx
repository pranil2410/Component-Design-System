import React, { useState } from 'react';
import styles from './NavBar.module.scss';

export interface NavBarLink {
  label: string;
  href: string;
  active?: boolean;
}

export interface NavBarProps {
  logo?: React.ReactNode;
  brandName?: string;
  links?: NavBarLink[];
  rightActions?: React.ReactNode;
  onLinkClick?: (link: NavBarLink) => void;
}

export const NavBar: React.FC<NavBarProps> = ({
  logo,
  brandName = 'DesignSystem',
  links = [],
  rightActions,
  onLinkClick,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const handleLinkClick = (e: React.MouseEvent, link: NavBarLink) => {
    if (onLinkClick) {
      e.preventDefault();
      onLinkClick(link);
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className={styles.navbar} aria-label="Main Navigation">
      <div className={styles.container}>
        {/* Brand/Logo Area */}
        <a href="/" className={styles.brand}>
          {logo && <span className={styles.logo}>{logo}</span>}
          <span className={styles.brandName}>{brandName}</span>
        </a>

        {/* Desktop Links */}
        <div className={styles.desktopNav}>
          <ul className={styles.linkList}>
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`${styles.navLink} ${link.active ? styles.active : ''}`}
                  aria-current={link.active ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, link)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right actions & Mobile trigger */}
        <div className={styles.actions}>
          {rightActions && <div className={styles.actionItems}>{rightActions}</div>}
          
          <button
            type="button"
            className={styles.mobileTrigger}
            onClick={toggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            aria-controls="mobile-nav-menu"
          >
            {mobileMenuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div id="mobile-nav-menu" className={`${styles.mobileMenu} animate-fade-in`}>
          <ul className={styles.mobileLinkList}>
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`${styles.mobileNavLink} ${link.active ? styles.active : ''}`}
                  aria-current={link.active ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, link)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          {rightActions && <div className={styles.mobileActions}>{rightActions}</div>}
        </div>
      )}
    </nav>
  );
};

export default NavBar;
