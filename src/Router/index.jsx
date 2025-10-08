import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'

import AddNotePage from '../pages/AddNotePage'
import DetailNotePageWrapper from '../pages/DetailNotePage'
import HomepageWrapper from '../pages/Homepage'
import NotFoundPage from '../pages/NotFoundPage'
import NoteApp from '../components/NoteApp'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import { useAuth } from '../Context/AuthContext'
import ProtectedRoute from './ProtectedRoute'

export default function Router() {
    const { authUser, loading } = useAuth();

    if (loading) {
        return <h2>Loading...</h2>;
    }


    return (
        <Routes>
            <Route element={<ProtectedRoute />}>
                <Route path="/" element={<NoteApp />}>
                    <Route index element={<HomepageWrapper />} />
                    <Route path="/add" element={<AddNotePage />} />
                    <Route path="/note/:id" element={<DetailNotePageWrapper />} />
                </Route>
            </Route>
            {/* <Route path="/" element={authUser ? <NoteApp /> : <Navigate to="/login" />}>
                <Route index element={<HomepageWrapper />} />
                <Route path="/add" element={<AddNotePage />} />
                <Route path="/note/:id" element={<DetailNotePageWrapper />} />
                <Route path="*" element={<NotFoundPage />} />
            </Route> */}
            <Route path="/login" element={!authUser ? <LoginPage />: <Navigate to="/" />} />
            <Route path="/register" element={!authUser ? <RegisterPage /> : <Navigate to="/" />} />

            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    )
}
