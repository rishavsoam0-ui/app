import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Callback.css';

const Callback = () => {
  const navigate = useNavigate();
  const { handleCallback } = useAuth();

  useEffect(() => {
    const processCallback = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get('code');
      const error = urlParams.get('error');

      if (error) {
        console.error('Auth error:', error);
        navigate('/login');
        return;
      }

      if (code) {
        const success = await handleCallback(code);
        if (success) {
          navigate('/');
        } else {
          navigate('/login');
        }
      } else {
        navigate('/login');
      }
    };

    processCallback();
  }, [handleCallback, navigate]);

  return (
    <div className="callback">
      <div className="callback-container">
        <div className="spinner-large"></div>
        <h2>Logging you in...</h2>
        <p>Please wait while we complete your authentication</p>
      </div>
    </div>
  );
};

export default Callback;