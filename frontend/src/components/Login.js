import React, { useState } from "react";
import axios from "axios";

function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleLogin = async () => {
        await axios.post("http://localhost:5000/api/login", {
            email,
            password,
            project: "alpha"
        });
        alert("Beta Login Success")
    };
    return (
        <div className="container mt-5">
            <div className="card p-4 col-md-4 mx-auto">
                <h3 className="text-center">Beta Login</h3>

                <input type="text" className="form-control mt-3"
                    placeholder="Email"
                    onChange={e => setEmail(e.target.value)} />

                <input type="password" className="form-control mt-3"
                    placeholder="Password"
                    onChange={e => setPassword(e.target.value)} />

                <button className="btn btn-primary mt-3 w-100"
                    onClick={handleLogin}>
                    Login
                </button>
            </div>
        </div>
    );
}

export default Login;