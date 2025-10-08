import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// import component
import Router from './Router';

// import style
import './styles/style.css';
import { AuthProvider } from './Context/AuthContext';
import { ThemeProvider } from './Context/ThemeContext';
import { LocaleProvider } from './Context/LocaleContext';

const root = createRoot(document.getElementById('root'));
root.render(
    <BrowserRouter>
        <AuthProvider>
            <ThemeProvider>
                <LocaleProvider>
                    <Router />
                </LocaleProvider>
            </ThemeProvider>
        </AuthProvider>
    </BrowserRouter>
);