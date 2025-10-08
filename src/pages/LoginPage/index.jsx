import React, { useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import PropTypes from 'prop-types';

import '../../styles/loginStyle.css';
import useInput from '../../hooks/useInput';
import { login } from '../../utils/api-data';
import { useAuth } from '../../Context/AuthContext';

export default function LoginPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const { loginSuccess } = useAuth();
    const [email, handleEmailChange] = useInput('');
    const [password, handlePasswordChange] = useInput('');

    const onLoginHandler = async(event) => {
        event.preventDefault();

        const from = location.state?.from?.pathName || '/';

        const { error, data: token } = await login({email, password})

        if (!error) {
            await loginSuccess(token);

            navigate(from, { replace: true });
        }
    }

    return (
        <div className='form-login'>
            <div className="card-login">
                <h2>Login</h2>
                <form onSubmit={onLoginHandler}>
                    <div>
                        <input type="text" id="email" name="email" value={email} onChange={handleEmailChange} placeholder="Email" />
                    </div>
                    <div>
                        <input type="password" id="password" name="password" value={password} onChange={handlePasswordChange} placeholder="Password" />
                    </div>
                    <button type="submit">Login</button>
                    <p>Belum punya akun? <Link to="/register">Register</Link></p>
                </form>
            </div>
        </div>
    )
}

LoginPage.propTypes = {
    email: PropTypes.string.isRequired,
    password: PropTypes.string.isRequired,
};