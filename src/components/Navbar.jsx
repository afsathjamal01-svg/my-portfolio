import { useState } from 'react';

const links = [
    { label: 'Home', target: 'home' },
    { label: 'Resume', target: 'resume' },
    { label: 'Portfolio', target: 'portfolio' },
    { label: 'Projects', target: 'projects' },
     
    { label: 'Contact', target: 'contact' },
];

export default function Navbar() {
    const [activeTarget, setActiveTarget] = useState('home');
    const [menuOpen, setMenuOpen] = useState(false);

    const handleNavigation = (target) => {
        setActiveTarget(target);
        setMenuOpen(false);
    };

    return (
        <header className="header">
            <a className="logo" href="#home" onClick={() => handleNavigation('home')}>Afza.</a>
            <button
                className="menu-toggle"
                id="menu-bar"
                type="button"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                aria-controls="primary-navigation"
                onClick={() => setMenuOpen((isOpen) => !isOpen)}
            >
                <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`} aria-hidden="true"></i>
            </button>

            <nav
                className={`navbar${menuOpen ? ' active' : ''}`}
                id="primary-navigation"
                aria-label="Primary navigation"
            >
                {links.map(({ label, target }) => (
                    <a
                        key={target}
                        className={activeTarget === target ? 'active' : ''}
                        href={`#${target}`}
                        onClick={() => handleNavigation(target)}
                    >
                        {label}
                    </a>
                ))}
            </nav>
        </header>
    );
}
