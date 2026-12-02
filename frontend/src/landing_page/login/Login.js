
import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

function Login() {
    const [mobile, setMobile] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await fetch('http://localhost:3002/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ mobile, password })
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || 'Login failed');
                return;
            }

            login(data.user, data.token);
            window.location.href = 'http://localhost:3001';

        } catch (err) {
            setError('Server connection failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='container'>
            <div className='row p-5 mt-5'>
                <h1 className='fs-2 text-center'>
                    Welcome back to your trading account
                </h1>

                <h3 className='text-muted mt-3 fs-4 text-center'>
                    Login to continue your investment journey
                </h3>

                <div className='col-6 p-5' style={{ marginTop: '70px' }}>
                    <img
                        src='media/stocks-acop.svg'
                        width="100%"
                        alt="Stock market illustration"
                    />
                </div>

                <div className='col-6 p-5 mt-5'>
                    <h2 className='fs-3'>Login now</h2>
                    <p className='text-muted'>
                        Enter your registered mobile number and password
                    </p>

                    <form onSubmit={handleSubmit}>
                        <div className='input-group mb-3' style={{ width: '80%' }}>
                            <span className='input-group-text fs-5'>
                                🇮🇳 +91
                            </span>

                            <input
                                type='tel'
                                className='form-control p-3 fs-5'
                                placeholder='Enter your mobile number'
                                value={mobile}
                                onChange={(e) => setMobile(e.target.value)}
                                maxLength={10}
                                pattern='[6-9][0-9]{9}'
                                required
                            />
                        </div>

                        <div className='mb-3' style={{ width: '80%' }}>
                            <input
                                type='password'
                                className='form-control p-3 fs-5'
                                placeholder='Enter your password'
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {error && (
                            <p className='text-danger'>{error}</p>
                        )}

                        <button
                            type='submit'
                            disabled={loading}
                            className='p-2 btn btn-primary fs-4 mb-2'
                            style={{ width: '50%' }}
                        >
                            {loading ? 'Please wait...' : 'Login'}
                        </button>
                    </form>

                    <p className='text-muted mt-3'>
                        Don't have an account? <Link to='/signup'>Signup</Link>
                    </p>

                    <p className='text-muted mt-3' style={{ fontSize: "13px" }}>
                        By continuing, you agree to our Terms of Service and Privacy Policy
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Login;
