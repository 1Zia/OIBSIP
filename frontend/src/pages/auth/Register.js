import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import AuthContext from '../../context/AuthContext';
import { FaUser, FaEnvelope, FaLock, FaPhone } from 'react-icons/fa';

const Register = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const initialValues = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
  };

  const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),
    password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password'), null], 'Passwords must match')
      .required('Confirm password is required'),
    phone: Yup.string()
      .matches(/^[0-9]{10}$/, 'Phone number must be 10 digits')
      .required('Phone number is required'),
  });

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    setIsSubmitting(true);
    try {
      await register({
        name: values.name,
        email: values.email,
        password: values.password,
        phone: values.phone,
      });
      resetForm();
      navigate('/verify-email');
    } catch (error) {
      console.error('Registration error:', error);
    } finally {
      setIsSubmitting(false);
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-card">
          <h2 className="auth-title">Create an Account</h2>
          <p className="auth-subtitle">Join us to order delicious pizzas!</p>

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
                      <FaUser />
                    </span>
                    <Field
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      className={`form-control ${errors.name && touched.name ? 'is-invalid' : ''}`}
                    />
                  </div>
                  <ErrorMessage name="name" component="div" className="error-message" />
                </div>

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

                <div className="form-group">
                  <div className="input-group">
                    <span className="input-icon">
                      <FaPhone />
                    </span>
                    <Field
                      type="text"
                      name="phone"
                      placeholder="Phone Number"
                      className={`form-control ${errors.phone && touched.phone ? 'is-invalid' : ''}`}
                    />
                  </div>
                  <ErrorMessage name="phone" component="div" className="error-message" />
                </div>

                <div className="form-group">
                  <div className="input-group">
                    <span className="input-icon">
                      <FaLock />
                    </span>
                    <Field
                      type="password"
                      name="password"
                      placeholder="Password"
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
                      placeholder="Confirm Password"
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
                  {isSubmitting ? 'Registering...' : 'Register'}
                </button>
              </Form>
            )}
          </Formik>

          <div className="auth-footer">
            <p>
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;