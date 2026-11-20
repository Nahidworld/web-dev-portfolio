import { useEffect, useState } from 'react';
import { navigation, profile, resumePath } from '../data/site';
import { DownloadIcon, CloseIcon, MenuIcon } from './icons';
import { ThemeToggle } from './ThemeToggle';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const resumeUrl = `${import.meta.env.BASE_URL}${resumePath}`;

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a
          className="brand"
          href="#home"
          onClick={() => setMenuOpen(false)}
          aria-label={`${profile.shortName} — back to top`}
        >
          {profile.brand}
          <span aria-hidden="true">.</span>
        </a>

        <nav
          className={`site-nav${menuOpen ? ' site-nav--open' : ''}`}
          id="primary-navigation"
          aria-label="Primary"
        >
          <ul className="site-nav__list">
            {navigation.map((item, index) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setMenuOpen(false)}>
                  <span className="site-nav__number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
            <li className="site-nav__resume">
              <a href={resumeUrl} download onClick={() => setMenuOpen(false)}>
                <span className="site-nav__number" aria-hidden="true">
                  ↗
                </span>
                Résumé
              </a>
            </li>
          </ul>
        </nav>

        <div className="site-header__actions">
          <ThemeToggle />
          <a className="button button--compact site-header__resume" href={resumeUrl} download>
            Résumé
            <DownloadIcon className="icon" />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon className={`menu-toggle__icon${menuOpen ? ' is-hidden' : ''}`} />
            <CloseIcon className={`menu-toggle__icon${menuOpen ? '' : ' is-hidden'}`} />
          </button>
        </div>
      </div>
    </header>
  );
}
