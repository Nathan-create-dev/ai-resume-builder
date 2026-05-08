import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import ResumeEditor from './pages/ResumeEditor';
import Login from './pages/Login';
import Signup from './pages/Signup';
import TemplateSelector from './pages/TemplateSelector';
import Pricing from './pages/Pricing';

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
    const token = localStorage.getItem('token');
    return token ? <>{children}</> : <Navigate to="/login" />;
};

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/dashboard" element={
                    <PrivateRoute>
                        <Dashboard />
                    </PrivateRoute>
                } />
                <Route path="/editor/:id" element={
                    <PrivateRoute>
                        <ResumeEditor />
                    </PrivateRoute>
                } />
                <Route path="/templates" element={
                    <PrivateRoute>
                        <TemplateSelector />
                    </PrivateRoute>
                } />
                <Route path="/pricing" element={<Pricing />} />
            </Routes>
        </Router>
    );
}

export default App;
