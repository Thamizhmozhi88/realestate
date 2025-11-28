import React, { useState, useEffect } from 'react';
import '../App.css';
import{Link} from 'react-router-dom';
import { FaHome } from "react-icons/fa";
import SigninSignupPopup from './SigninSignupPopup';

function Navbar() {
    const [openPopup, setOpenPopup] = useState(false);
    const [loggedIn, setLoggedIn] = useState(false);
    const [userEmail, setUserEmail] = useState("");

    // Check login status on refresh
    useEffect(() => {
        const loginStatus = localStorage.getItem("loggedIn");
        const userData = JSON.parse(localStorage.getItem("user"));
        if (loginStatus === "true" && userData) {
            setLoggedIn(true);
            setUserEmail(userData.email);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("loggedIn");
        setLoggedIn(false);
        setUserEmail("");
    };

    return (
        <div>
            <nav className='navbar'>
                
                <div>
                    <FaHome style={{ fontSize: '50px', color: 'gold' }} />
                    <Link to="/" className="logo">DreamHome</Link>
                </div>

                <div>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><Link to="/contact">Contact</Link></li>
                        <li><Link to="/properties">Properties</Link></li>
                    </ul>
                </div>

                <div className="signbtn">
                    {!loggedIn ? (
                        <button className="btn" onClick={() => setOpenPopup(true)}>
                            SignIn
                        </button>
                    ) : (
                        <>
                            <span className="welcome-text">Welcome, {userEmail}</span>
                            <button className="btn logout-btn" onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    )}
                </div>

            </nav>

            {openPopup && (
                <SigninSignupPopup 
                    close={() => {
                        setOpenPopup(false);

                        const loginStatus = localStorage.getItem("loggedIn");
                        const userData = JSON.parse(localStorage.getItem("user"));

                        if (loginStatus === "true" && userData) {
                            setLoggedIn(true);
                            setUserEmail(userData.email);
                        }
                    }}
                />
            )}
        </div>
    );
}

export default Navbar;
