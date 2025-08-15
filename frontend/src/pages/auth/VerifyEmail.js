import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import { FaEnvelope, FaCheckCircle } from 'react-icons/fa';

const VerifyEmail = () => {
  const { verifyEmail, resendVerificationEmail } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState('');

  // Extract token from URL if present
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const token = searchParams.get('token');

    if (token) {
      handleVerification(token);
    }
  }, [location]);

  const handleVerification = async (token) => {
    setIsVerifying(true);
    setError('');

    try {
      await verifyEmail(token);
      setVerified(true);
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (err) {
      setError('Verification failed. The token may be invalid or expired.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResendEmail = async () => {
    setIsResending(true);
    setError('');

    try {
      await resendVerificationEmail();
    } catch (err) {
      setError('Failed to resend verification email. Please try again later.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-card">
          {verified ? (
            <div className="verification-success">
              <div className="success-icon">
                <FaCheckCircle />
              </div>
              <h2 className="auth-title">Email Verified!</h2>
              <p className="auth-subtitle">
                Your email has been successfully verified. Redirecting to login...
              </p>
            </div>
          ) : (
            <>
              <div className="verification-icon">
                <FaEnvelope />
              </div>
              <h2 className="auth-title">Verify Your Email</h2>
              <p className="auth-subtitle">
                We've sent a verification link to your email address. Please check your inbox and click the link to verify your account.
              </p>

              {error && <div className="alert alert-danger">{error}</div>}

              {isVerifying ? (
                <div className="text-center">
                  <div className="spinner"></div>
                  <p>Verifying your email...</p>
                </div>
              ) : (
                <div className="verification-actions">
                  <p>Didn't receive the email?</p>
                  <button
                    onClick={handleResendEmail}
                    className="btn btn-secondary"
                    disabled={isResending}
                  >
                    {isResending ? 'Sending...' : 'Resend Verification Email'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;