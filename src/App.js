import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './utils/ProtectedRoute';
import Login from './pages/Login';
import Principal from './pages/Principal';
import Conferencistas from './pages/Conferencistas';
import Auditorios from './pages/Auditorios';
import Reservas from './pages/Reservas';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Navigate to="/principal" replace />} />
            <Route 
              path="/principal" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <Principal />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/conferencistas" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <Conferencistas />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/auditorios" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <Auditorios />
                  </Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/reservas" 
              element={
                <ProtectedRoute>
                  <Layout>
                    <Reservas />
                  </Layout>
                </ProtectedRoute>
              } 
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
