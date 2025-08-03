import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Components
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import CoursePage from './pages/CoursePage';
import QuizPage from './pages/QuizPage';
import NotepadPage from './pages/NotepadPage';
import GamePage from './pages/GamePage';
import TenseMapPage from './pages/TenseMapPage';
import VerifyEmailPage from './pages/VerifyEmailPage';
import NotFoundPage from './pages/NotFoundPage';

// Tense Map Pages
import CourseDetailPage from './pages/CourseDetailPage';
import ModalsPage from './pages/ModalsPage';
import FutureTensesPage from './pages/FutureTensesPage';
import ConditionalTensesPage from './pages/ConditionalTensesPage';
import ModEdMapPage from './pages/ModEdMapPage';
import CourseManagementPage from './pages/CourseManagementPage';

// Context
import { AuthProvider } from './contexts/AuthContext';

function App() {
  return (
    <AuthProvider>
      <div className="App min-h-screen bg-background">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/courses" element={<CoursePage />} />
            <Route path="/admin/courses" element={<CourseManagementPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/notepad" element={<NotepadPage />} />
            <Route path="/games" element={<GamePage />} />
            <Route path="/tense-map" element={<TenseMapPage />} />
            <Route path="/tensemap" element={<TenseMapPage />} />
            <Route path="/map/cond" element={<ConditionalTensesPage />} />
            <Route path="/map/future" element={<FutureTensesPage />} />
            <Route path="/map/mod" element={<ModalsPage />} />
            <Route path="/map/mod-past" element={<ModEdMapPage />} />
            <Route path="/course/:courseId" element={<CourseDetailPage />} />
            <Route path="/modals" element={<ModalsPage />} />
            <Route path="/future-tenses" element={<FutureTensesPage />} />
            <Route path="/conditionals" element={<ConditionalTensesPage />} />
            <Route path="/verify-email" element={<VerifyEmailPage />} />
            <Route path="/not-found" element={<NotFoundPage />} />
            <Route path="*" element={<Navigate to="/not-found" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App; 