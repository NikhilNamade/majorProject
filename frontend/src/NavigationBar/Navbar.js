import React, { useState, useEffect, useContext } from 'react';
import '../ComponentCSS/Navbar.css';
import Logo from '../assests/Logo.png';
import ProfileImg from '../assests/profile.png';
import { APIContext } from '../context/APIContext';
import { useNavigate, Link } from 'react-router-dom';

const Navbar = () => {
    const { fecthByToken, currUser } = useContext(APIContext)
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false); // You can manage this with your auth state
    const navigation = useNavigate()
    useEffect(() => {
        if (localStorage.getItem("token")) {
            fecthByToken()
        }
    }, [])

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handleLogin = () => {
        navigation("/login")
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        // Add your logout logic here
    };

    useEffect(() => {
        if (localStorage.getItem("token")) {
            setIsLoggedIn(true)
        } else {
            setIsLoggedIn(false)
        }
    }, [isLoggedIn])


    return (
        <nav className="navbar">
            <div className="navbar-container">
                {/* Logo Section */}
                <div className="navbar-logo">
                    <img src={Logo} alt="Logo" className="logo-image" />
                </div>

                {/* Right Side Container - Navigation + Auth */}
                <div className="navbar-right">
                    {/* Desktop Navigation Items */}
                    <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
                        <li className="navbar-item">
                            <Link to="/alumniDirectory" className="navbar-link">Alumni Directory</Link>
                        </li>
                        <li className="navbar-item">
                            <Link to="/jobBoards" className="navbar-link">Job Board</Link>
                        </li>
                        <li className="navbar-item">
                            <Link to="/events" className="navbar-link">Events</Link>
                        </li>
                        <li className="navbar-item">
                            <Link to="/campaign" className="navbar-link">Campaigns</Link>
                        </li>
                        <li className="navbar-item">
                            <Link to="/posts" className="navbar-link">Posts</Link>
                        </li>
                    </ul>


                    {/* Desktop Auth Section */}
                    <div className="navbar-auth desktop-auth">
                        {!isLoggedIn ? (
                            <button className="login-btn" onClick={handleLogin}>
                                Login
                            </button>
                        ) : (
                            <div className="user-menu">
                                <div className="profile-wrapper">
                                    <img
                                        src={currUser ? currUser.Profile : ProfileImg}
                                        alt="Profile"
                                        className="profile-image"
                                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    />
                                    {isMenuOpen && (
                                        <ul className="dropdown-menu">
                                            <li onClick={() => {navigation("/overView");setIsMenuOpen(!isMenuOpen)}}>Overview</li>
                                            <li onClick={() => {
                                                localStorage.removeItem("token");
                                                setIsLoggedIn(false);
                                                setIsMenuOpen(!isMenuOpen)
                                            }}>Logout</li>
                                        </ul>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="navbar-toggle" onClick={toggleMenu}>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;