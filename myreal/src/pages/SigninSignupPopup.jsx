import React, { useState } from "react";

function SigninSignupPopup({ close }) {
    const [isLogin, setIsLogin] = useState(false); 
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    // -------------------- SIGNUP --------------------
    const handleSignup = () => {
        if (!email || !password || !confirmPassword) {
            setError("All fields are required");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        // Save user in localStorage
        localStorage.setItem("user", JSON.stringify({ email, password }));
        alert("Account Created Successfully!");
        close(); 
    };

    // -------------------- LOGIN --------------------
    const handleLogin = () => {
        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (!storedUser) {
            setError("No account found. Please signup first.");
            return;
        }

        if (storedUser.email === email && storedUser.password === password) {
            alert("Login Successful!");
            localStorage.setItem("loggedIn", "true");
            close();
        } else {
            setError("Invalid email or password");
        }
    };

    return (
        <div className="popup-overlay">
            <div className="popup-box">

                <button className="close-btn" onClick={close}>✖</button>

                <h2>{isLogin ? "Login" : "Create Account"}</h2>

                {error && <p className="error-text">{error}</p>}

                <input 
                    type="text" 
                    placeholder="Email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input 
                    type="password" 
                    placeholder="Password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {!isLogin && (
                    <input 
                        type="password" 
                        placeholder="Confirm Password" 
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                )}

                <button 
                    className="primary-btn"
                    onClick={isLogin ? handleLogin : handleSignup}
                >
                    {isLogin ? "Login" : "Signup"}
                </button>

                <p className="switch-text">
                    {isLogin ? (
                        <>
                            Don't have an account?
                            <span className="link" onClick={() => { setIsLogin(false); setError(""); }}>
                                Signup
                            </span>
                        </>
                    ) : (
                        <>
                            Already have an account?
                            <span className="link" onClick={() => { setIsLogin(true); setError(""); }}>
                                Login
                            </span>
                        </>
                    )}
                </p>

            </div>
        </div>
    );
}

export default SigninSignupPopup;
