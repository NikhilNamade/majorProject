import React, { useState } from 'react';
 import '../ComponentCSS/Navbar.css';
import { Link } from 'react-router-dom';

const HomeNavbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className="home-navbar">
            <div className="home-navbar-container">
                {/* Navigation Items - Centered */}
                <ul className={`home-navbar-menu ${isMenuOpen ? 'active' : ''}`}>
                    <li className="navbar-item">
                        <Link to="/home/overview" className="navbar-link">Overview</Link>
                    </li>
                    <li className="navbar-item">
                        <Link to="/home/connects" className="navbar-link">Connects</Link>
                    </li>
                </ul>

                {/* Mobile Menu Toggle */}
                <div className="navbar-toggle" onClick={toggleMenu}>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </div>
            </div>
        </nav>
    );
}

export default HomeNavbar