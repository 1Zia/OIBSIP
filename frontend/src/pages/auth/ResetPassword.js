import React, { useState, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import AuthContext from '../../context/AuthContext';
import { FaLock } from 'react-icons/fa';

const ResetPassword = () => {
  const { resetPassword } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Extract token from URL
  const searchParams = new URLSearchParams(location.search);
  const token = searchParams.get('token');

  const initialValues = {
    password: '',
    confirmPassword: '',
  };

  const validationSchema = Yup.object({
    password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password'), null], 'Passwords must match')
      .required('Confirm password is required'),
  });

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    if (!token) {
      setError('Invalid or missing reset token. Please request a new password reset link.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      await resetPassword(token, values.password);
      resetForm();
      navigate('/login', { state: { message: 'Password reset successful. You can now login with your new password.' } });
    } catch (err) {
      setError('Failed to reset password. The token may be invalid or expired.');
    } finally {
      setIsSubmitting(false);
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-card">
          <h2 className="auth-title">Reset Password</h2>
          <p className="auth-subtitle">
            Enter your new password below.
          </p>

          {error && <div className="alert alert-danger">{error}</div>}

          {!token ? (
            <div className="alert alert-warning">
              Invalid or missing reset token. Please request a new password reset link.
            </div>
          ) : (
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ errors, touched }) => (
                <Form className="auth-form">
                  <div className="form-group">
                    <div className="input-group">
                      <span className="input-icon">
                        <FaLock />
                      </span>
                      <Field
                        type="password"
                        name="password"
                        placeholder="New Password"
                        className={`form-control ${errors.password && touched.password ? 'is-invalid' : ''}`}
                      />
                    </div>
                    <ErrorMessage name="password" component="div" className="error-message" />
                  </div>

                  <div className="form-group">
                    <div className="input-group">
                      <span className="input-icon">
                        <FaLock />
                      </span>
                      <Field
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm New Password"
                        className={`form-control ${errors.confirmPassword && touched.confirmPassword ? 'is-invalid' : ''}`}
                      />
                    </div>
                    <ErrorMessage name="confirmPassword" component="div" className="error-message" />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-block"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Resetting...' : 'Reset Password'}
                  </button>
                </Form>
              )}
            </Formik>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;