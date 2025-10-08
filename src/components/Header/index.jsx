import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MdLogout } from "react-icons/md";

// import style
import '../../styles/headerStyle.css'
import SearchNote from '../SearchNote'
import { useAuth } from '../../Context/AuthContext';
import { useTheme } from '../../Context/ThemeContext';
import { FaMoon, FaSun } from 'react-icons/fa';
import { useLang } from '../../Context/LocaleContext';

export default function Header() {
  const { logout } = useAuth();
  const { lang, changeLang } = useLang();
  const {theme, toggleTheme} = useTheme();
  
  function onLogoutHandler() {
    alert('Logout berhasil');
    logout();
  }

  return (
    <header>
      <div className="container">
        <h1>
          <Link to={'/'} style={{ textDecoration: 'none', color: theme === 'light' ? '#4b4f5d' : '#ffffff' }}>
            Personal Notes
          </Link>
        </h1>
        <div className="header-right">
          <SearchNote />
          <h3 style={{ cursor: 'pointer' }} onClick={() => changeLang(lang === 'id' ? 'en' : 'id')}>{lang === 'id' ? 'ENG' : 'IND' }</h3>
          <button onClick={toggleTheme} style={{ fontSize: '1.8rem', color : theme === 'light' ? '#4b4f5d' : '#ffffff', cursor: 'pointer', outline: 'none', border: 'none', background: 'none', display: 'flex', alignItems: 'center' }}>{theme === 'light' ? (
            <FaMoon />
          ) : (
            <FaSun />
          )}</button>
          <MdLogout onClick={onLogoutHandler} style={{ fontSize: '1.8rem', color: theme === 'light' ? '#4b4f5d' : '#ffffff', cursor: 'pointer'}} />
        </div>
      </div>
    </header>
  )
}
