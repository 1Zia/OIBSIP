import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import AuthContext from '../../context/AuthContext';
import { FaEnvelope } from 'react-icons/fa';

const ForgotPassword = () => {
  const { forgotPassword } = useContext(AuthContext);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const initialValues = {
    email: '',
  };

  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),
  });

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    setIsSubmitting(true);
    try {
      await forgotPassword(values.email);
      resetForm();
      setEmailSent(true);
    } catch (error) {
      console.error('Forgot password error:', error);
    } finally {
      setIsSubmitting(false);
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-card">
          {emailSent ? (
            <div className="email-sent">
              <div className="email-icon">
                <FaEnvelope />
              </div>
              <h2 className="auth-title">Email Sent!</h2>
              <p className="auth-subtitle">
                We've sent a password reset link to your email address. Please check your inbox and follow the instructions to reset your password.
              </p>
              <div className="auth-footer">
                <p>
                  <Link to="/login">Back to Login</Link>
                </p>
              </div>
            </div>
          ) : (
            <>
              <h2 className="auth-title">Forgot Password</h2>
              <p className="auth-subtitle">
                Enter your email address and we'll send you a link to reset your password.
              </p>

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
                          <FaEnvelope />
                        </span>
                        <Field
                          type="email"
                          name="email"
                          placeholder="Email Address"
                          className={`form-control ${errors.email && touched.email ? 'is-invalid' : ''}`}
                        />
                      </div>
                      <ErrorMessage name="email" component="div" className="error-message" />
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary btn-block"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Reset Link'}
                    </button>
                  </Form>
                )}
              </Formik>

              <div className="auth-footer">
                <p>
                  Remember your password? <Link to="/login">Login</Link>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;