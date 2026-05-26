import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:5000/api/auth'
    : 'https://coderizzengineers12.onrender.com/api/auth';

const OAuthSuccess = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await axios.get(`${API_URL}/me`, {
                    withCredentials: true
                });
                if (response.data.success) {
                    // Force reload so AuthContext re-runs checkAuth with the new cookie
                    window.location.href = '/';
                } else {
                    navigate('/login');
                }
            } catch (err) {
                console.error('OAuth error:', err);
                navigate('/login');
            }
        };

        fetchUser();
    }, []);

    return (
        <div
            style={{ color: 'var(--text-main)', backgroundColor: 'var(--bg-color)' }}
            className="min-h-screen flex items-center justify-center"
        >
            <p>Logging you in...</p>
        </div>
    );
};

export default OAuthSuccess;