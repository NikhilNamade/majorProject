import React from 'react'
import { useState } from "react"
import { useNavigate } from 'react-router-dom';
import '../ComponentCSS/Login.css';
const Login = ({setProgress}) => {
    const [credentials, setCredentials] = useState({ email: "", password: "" });
    const navigator = useNavigate();
    const handleRegister = () => {
        navigator("/register");
    }
    const handleLogin = async (e) => {
        e.preventDefault();
        setProgress(25)
        try {
            const response = await fetch("http://localhost:5000/api/user/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email: credentials.email, password: credentials.password })
            });
            setProgress(70)
            const data = await response.json();
            if (!data.success) {
                alert(data.msg)
            } else {
                navigator("/home/overview")
                localStorage.setItem("token",data.token)
            }
            setProgress(80)
            setProgress(100)
        } catch (error) {
            console.log("Login:" + error);
            alert("Something went wrong");
        }
    }
    return (
        <div className="Login_container">
            <form className="Login_Box">
                <h2 className="register-title">Welcome Back</h2>
                <div className="box">
                    <label>Email ID:</label>
                    <input type="email" name="email" placeholder="Enter Your Email" onChange={(e) => {
                        setCredentials({ ...credentials, [e.target.name]: e.target.value });
                    }}
                        value={credentials.email}
                    />
                </div>
                <div className="box">
                    <label>Password:</label>
                    <input type="password" placeholder="Enter Your Password" name="password" onChange={(e) => {
                        setCredentials({ ...credentials, [e.target.name]: e.target.value });
                    }} />
                </div>
                <button type="submit" onClick={handleLogin}>Login</button>
                <p className="register-link">
                    Don't have an account?
                    <span className="link-text" onClick={handleRegister}>Register</span>
                </p>
            </form>
        </div>
    );
}

export default Login;