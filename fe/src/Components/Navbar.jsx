import { useState } from 'react';
import logo from '../assets/images/ninja.png';
import { Link as ScrollLink } from 'react-scroll';
import { useTheme } from '../contexts/ThemeContext';

const navItems = [
    { label: 'Projects', target: 'achievement' },
    { label: 'About', target: 'about' },
    { label: 'Experience', target: 'experience' },
    { label: 'Contact', target: 'contact' },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { theme, setTheme } = useTheme();
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const nextThemeLabel = nextTheme === 'light' ? 'white' : 'black';

    const closeNavbar = () => setIsOpen(false);
    const toggleNavbar = () => setIsOpen((current) => !current);

    return (
        <nav className="navbar navbar-expand-lg fixed-top portfolio-navbar">
            <div className="container portfolio-navbar-inner">
                <ScrollLink
                    to="home"
                    smooth={true}
                    duration={500}
                    className="navbar-brand portfolio-brand"
                    onClick={closeNavbar}
                >
                    <img className="logoNav" src={logo} alt="Kabano Festo logo" />
                    <span className={`portfolio-brand-name ${theme === 'light' ? 'is-light' : 'is-dark'}`}>Festo.dev</span>
                </ScrollLink>

                <button
                    type="button"
                    className="portfolio-theme-toggle portfolio-theme-toggle-mobile"
                    onClick={() => setTheme(nextTheme)}
                    aria-label={`Switch to ${nextThemeLabel} theme`}
                    aria-pressed={theme === 'light'}
                    title={`Switch to ${nextThemeLabel} theme`}
                >
                    <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill'}`} aria-hidden="true" />
                </button>

                <button
                    className={`navbar-toggler portfolio-toggler ${isOpen ? '' : 'collapsed'}`}
                    type="button"
                    onClick={toggleNavbar}
                    aria-label="Toggle navigation"
                    aria-expanded={isOpen}
                >
                    <span className="portfolio-toggler-box" aria-hidden="true">
                        <span className="portfolio-toggler-line"></span>
                        <span className="portfolio-toggler-line"></span>
                        <span className="portfolio-toggler-line"></span>
                    </span>
                </button>

                <div className={`navbar-collapse portfolio-menu ${isOpen ? 'is-open' : ''}`}>
                    <ul className="navbar-nav ms-auto align-items-lg-center portfolio-nav-list">
                        {navItems.map((item) => (
                            <li className="nav-item" key={item.target}>
                                <ScrollLink
                                    to={item.target}
                                    spy={true}
                                    smooth={true}
                                    duration={500}
                                    offset={-95}
                                    activeClass="active"
                                    className="nav-link portfolio-nav-link"
                                    onClick={closeNavbar}
                                >
                                    {item.label}
                                </ScrollLink>
                            </li>
                        ))}
                        <li className="nav-item d-none d-lg-block">
                            <button
                                type="button"
                                className="portfolio-theme-toggle"
                                onClick={() => setTheme(nextTheme)}
                                aria-label={`Switch to ${nextThemeLabel} theme`}
                                aria-pressed={theme === 'light'}
                                title={`Switch to ${nextThemeLabel} theme`}
                            >
                                <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill'}`} aria-hidden="true" />
                            </button>
                        </li>
                        <li className="nav-item">
                            <div className="nav-pill-group">
                                <a href="/resume.pdf" download="Kabano-Festo-Resume" className="nav-btn nav-btn-resume">
                                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                                        <path d="M4 2h6l3 3v9H4V2z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" fill="none" />
                                        <path d="M9 2v4h3" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
                                        <path d="M6 10l2 2 2-2M8 12V7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    Resume
                                </a>
                                <div className="nav-divider" />
                                <a href="/login" className="nav-btn nav-btn-connect">
                                    Let&apos;s Connect
                                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </a>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
