
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Signup() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [mobile, setMobile] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setLoading(true);

        try {
            const response = await fetch('http://localhost:3002/auth/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name,
                    email,
                    mobile,
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || 'Signup failed');
                return;
            }

            setMessage('Account created successfully!');

            setTimeout(() => {
                navigate('/login');
            }, 1000);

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
                    Open a free demat and trading account online
                </h1>

                <h3 className='text-muted mt-3 fs-4 text-center'>
                    Start investing brokerage free and join a community of 1.8+ crore investors and traders
                </h3>

                <div className='col-6 p-5' style={{ marginTop: '140px' }}>
                    <img src='media/signup.png' width="100%" alt="Signup" />
                </div>

                <div className='col-6 p-5 mt-5'>
                    <h2 className='fs-3'>Signup now</h2>
                    <p className='text-muted'>Create your account</p>

                    <form onSubmit={handleSubmit}>
                        <div className='mb-3' style={{ width: '80%' }}>
                            <input
                                type='text'
                                className='form-control p-3 fs-5'
                                placeholder='Enter your full name'
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className='mb-3' style={{ width: '80%' }}>
                            <input
                                type='email'
                                className='form-control p-3 fs-5'
                                placeholder='Enter your email'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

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
                                minLength={6}
                                required
                            />
                        </div>

                        {error && (
                            <p className='text-danger'>{error}</p>
                        )}

                        {message && (
                            <p className='text-success'>{message}</p>
                        )}

                        <button
                            type='submit'
                            disabled={loading}
                            className='p-2 btn btn-primary fs-4 mb-2'
                            style={{ width: '50%' }}
                        >
                            {loading ? 'Please wait...' : 'Sign Up'}
                        </button>
                    </form>

                    <p className='text-muted mt-3'>
                        Already have an account? <Link to='/login'>Login</Link>
                    </p>

                    <p className='text-muted mt-3' style={{ fontSize: "13px" }}>
                        By continuing, you agree to our Terms of Service and Privacy Policy
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Signup;
