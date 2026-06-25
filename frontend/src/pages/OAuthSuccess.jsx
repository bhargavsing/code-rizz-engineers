import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const backendURL = import.meta.env.VITE_API_URL
    || (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
        ? 'http://localhost:5000'
        : 'https://coderizzengineers12.onrender.com');
const API_URL = `${backendURL}/api/auth`;

const OAuthSuccess = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const params = new URLSearchParams(window.location.hash.slice(1));
                const token = params.get('token');
                if (token) {
                    localStorage.setItem('authToken', token);
                    window.history.replaceState({}, document.title, '/oauth-success');
                }

                const response = await axios.get(`${API_URL}/me`, {
                    withCredentials: true,
                    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
                });
                if (response.data.success) {
                    window.location.replace('/');
                } else {
                    navigate('/auth');
                }
            } catch (err) {
                console.error('OAuth error:', err);
                navigate('/auth');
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
