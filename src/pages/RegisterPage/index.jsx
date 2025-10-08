import React from 'react'
import PropTypes from 'prop-types';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../../utils/api-data';
import useInput from '../../hooks/useInput';

export default function RegisterPage() {
    const navigate = useNavigate();
    const [name, handleNameChange] = useInput('');
    const [email, handleEmailChange] = useInput('');
    const [password, handlePasswordChange] = useInput('');
    const [confirmPassword, handleConfirmPasswordChange] = useInput('');

    const onRegisterHandler = async(event) => {
        event.preventDefault();

        if(password !== confirmPassword) {
            alert('Password dan Confirm Password harus sama');
            return;
        }

        const { error } = await register({ name, email, password });

        if (!error) {
            alert('Registrasi berhasil, silahkan login');
            navigate('/login');
        }
    }

    return (
        <div className='form-login'>
            <div className="card-login">
                <h2>Register</h2>
                <form onSubmit={onRegisterHandler}>
                    <div>
                        <input type="text" id="name" name="name" value={name} onChange={handleNameChange} placeholder="Username" />
                    </div>
                    <div>
                        <input type="email" id="email" name="email" value={email} onChange={handleEmailChange} placeholder="Email" />
                    </div>
                    <div>
                        <input type="password" id="password" name="password" value={password} onChange={handlePasswordChange} placeholder="Password" />
                    </div>
                    <div>
                        <input type="password" id="confirm-password" name="confirm-password" value={confirmPassword} onChange={handleConfirmPasswordChange} placeholder="Confirm Password" />
                    </div>
                    <button type="submit">Register</button>
                    <p>Sudah punya akun? <Link to="/login">Login</Link></p>
                </form>
            </div>
        </div>
    )
}

RegisterPage.propTypes = {
    name: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    password: PropTypes.string.isRequired,
    confirmPassword: PropTypes.string.isRequired,
}