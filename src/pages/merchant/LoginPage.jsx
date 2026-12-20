import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Store, Lock, Mail, ArrowLeft } from "lucide-react";

function LoginPage() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    function handleLogin(event) {
        event.preventDefault();

        const correctEmail = "merchant@rasanusa.id";
        const correctPassword = "rasanusa123";

        if (email === correctEmail && password === correctPassword) {
            localStorage.setItem("rasanusa_merchant_login", "true");

            navigate("/dashboard");
        } else {
            setMessage("Email atau password yang kamu masukkan salah.");
        }
    }

    return (
        <div className="login-page">
            <div className="login-left">
                <Link to="/" className="login-back">
                    <ArrowLeft size={18} />
                    Kembali ke Homepage
                </Link>

                <div className="login-brand">
                    <div className="login-brand-icon">
                        <Store size={35} />
                    </div>

                    <h1>
                        Rasa<span>Nusa.</span>
                    </h1>

                    <p>Platform Digital untuk UMKM Kuliner Indonesia.</p>
                </div>

                <div className="login-decoration">
                    <div className="decoration-circle circle-one"></div>
                    <div className="decoration-circle circle-two"></div>
                    <div className="decoration-square">RN</div>
                    <h2>Kembangkan Bisnis Kuliner Anda Tanpa Batas.</h2>
                </div>

                <p className="login-footer">
                    © 2026 Rasa Nusa. All rights reserved.
                </p>
            </div>

            <div className="login-right">
                <div className="login-card">
                    <div className="login-card-icon">
                        <Lock size={25} />
                    </div>

                    <p className="section-label">MERCHANT CENTER</p>
                    <h2>Selamat Datang!</h2>

                    <p className="login-description">
                        Masuk ke akun merchant Anda untuk mengelola website dan
                        bisnis kuliner.
                    </p>

                    <form onSubmit={handleLogin}>
                        <label>Email</label>

                        <div className="login-input-wrapper">
                            <Mail size={18} />
                            <input
                                type="email"
                                placeholder="Masukkan email"
                                value={email}
                                onChange={(event) =>
                                    setEmail(event.target.value)
                                }
                                required
                            />
                        </div>

                        <label>Password</label>

                        <div className="login-input-wrapper">
                            <Lock size={18} />
                            <input
                                type="password"
                                placeholder="Masukkan password"
                                value={password}
                                onChange={(event) =>
                                    setPassword(event.target.value)
                                }
                                required
                            />
                        </div>

                        {message && <p className="login-error">{message}</p>}

                        <button type="submit" className="login-button">
                            Masuk ke Dashboard
                        </button>
                    </form>

                    <div className="login-demo-account">
                        <strong>Akun untuk demonstrasi</strong>
                        <p>Email: merchant@rasanusa.id</p>
                        <p>Password: rasanusa123</p>
                    </div>

                    <p className="login-register">
                        Belum menjadi mitra?{" "}
                        <Link to="/">Pelajari Rasa Nusa</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;
