import React, { useState, useContext, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import AuthContext from '../../context/AuthContext';
import { FaUser, FaPhone, FaMapMarkerAlt, FaLock } from 'react-icons/fa';

const Profile = () => {
  const { user, updateProfile, updatePassword } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('profile');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const profileInitialValues = {
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
  };

  const passwordInitialValues = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  };

  const profileValidationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    phone: Yup.string()
      .matches(/^[0-9]{10}$/, 'Phone number must be 10 digits')
      .required('Phone number is required'),
    address: Yup.string().required('Address is required'),
  });

  const passwordValidationSchema = Yup.object({
    currentPassword: Yup.string().required('Current password is required'),
    newPassword: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('New password is required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('newPassword'), null], 'Passwords must match')
      .required('Confirm password is required'),
  });

  const handleProfileSubmit = async (values, { setSubmitting }) => {
    setIsSubmitting(true);
    try {
      await updateProfile(values);
    } catch (error) {
      console.error('Profile update error:', error);
    } finally {
      setIsSubmitting(false);
      setSubmitting(false);
    }
  };

  const handlePasswordSubmit = async (values, { setSubmitting, resetForm }) => {
    setIsSubmitting(true);
    try {
      await updatePassword(
        values.currentPassword,
        values.newPassword
      );
      resetForm();
    } catch (error) {
      console.error('Password update error:', error);
    } finally {
      setIsSubmitting(false);
      setSubmitting(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-card">
          <h2 className="profile-title">My Profile</h2>

          <div className="profile-tabs">
            <button
              className={`tab-button ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              Profile Information
            </button>
            <button
              className={`tab-button ${activeTab === 'password' ? 'active' : ''}`}
              onClick={() => setActiveTab('password')}
            >
              Change Password
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'profile' && (
              <div className="profile-tab">
                <Formik
                  initialValues={profileInitialValues}
                  validationSchema={profileValidationSchema}
                  onSubmit={handleProfileSubmit}
                  enableReinitialize
                >
                  {({ errors, touched }) => (
                    <Form className="profile-form">
                      <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <div className="input-group">
                          <span className="input-icon">
                            <FaUser />
                          </span>
                          <Field
                            type="text"
                            name="name"
                            id="name"
                            placeholder="Full Name"
                            className={`form-control ${errors.name && touched.name ? 'is-invalid' : ''}`}
                          />
                        </div>
                        <ErrorMessage name="name" component="div" className="error-message" />
                      </div>

                      <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <div className="input-group">
                          <span className="input-icon">
                            <FaPhone />
                          </span>
                          <Field
                            type="text"
                            name="phone"
                            id="phone"
                            placeholder="Phone Number"
                            className={`form-control ${errors.phone && touched.phone ? 'is-invalid' : ''}`}
                          />
                        </div>
                        <ErrorMessage name="phone" component="div" className="error-message" />
                      </div>

                      <div className="form-group">
                        <label htmlFor="address">Delivery Address</label>
                        <div className="input-group">
                          <span className="input-icon">
                            <FaMapMarkerAlt />
                          </span>
                          <Field
                            as="textarea"
                            name="address"
                            id="address"
                            placeholder="Delivery Address"
                            className={`form-control ${errors.address && touched.address ? 'is-invalid' : ''}`}
                          />
                        </div>
                        <ErrorMessage name="address" component="div" className="error-message" />
                      </div>

                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Updating...' : 'Update Profile'}
                      </button>
                    </Form>
                  )}
                </Formik>
              </div>
            )}

            {activeTab === 'password' && (
              <div className="password-tab">
                <Formik
                  initialValues={passwordInitialValues}
                  validationSchema={passwordValidationSchema}
                  onSubmit={handlePasswordSubmit}
                >
                  {({ errors, touched }) => (
                    <Form className="password-form">
                      <div className="form-group">
                        <label htmlFor="currentPassword">Current Password</label>
                        <div className="input-group">
                          <span className="input-icon">
                            <FaLock />
                          </span>
                          <Field
                            type="password"
                            name="currentPassword"
                            id="currentPassword"
                            placeholder="Current Password"
                            className={`form-control ${errors.currentPassword && touched.currentPassword ? 'is-invalid' : ''}`}
                          />
                        </div>
                        <ErrorMessage name="currentPassword" component="div" className="error-message" />
                      </div>

                      <div className="form-group">
                        <label htmlFor="newPassword">New Password</label>
                        <div className="input-group">
                          <span className="input-icon">
                            <FaLock />
                          </span>
                          <Field
                            type="password"
                            name="newPassword"
                            id="newPassword"
                            placeholder="New Password"
                            className={`form-control ${errors.newPassword && touched.newPassword ? 'is-invalid' : ''}`}
                          />
                        </div>
                        <ErrorMessage name="newPassword" component="div" className="error-message" />
                      </div>

                      <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm New Password</label>
                        <div className="input-group">
                          <span className="input-icon">
                            <FaLock />
                          </span>
                          <Field
                            type="password"
                            name="confirmPassword"
                            id="confirmPassword"
                            placeholder="Confirm New Password"
                            className={`form-control ${errors.confirmPassword && touched.confirmPassword ? 'is-invalid' : ''}`}
                          />
                        </div>
                        <ErrorMessage name="confirmPassword" component="div" className="error-message" />
                      </div>

                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Updating...' : 'Update Password'}
                      </button>
                    </Form>
                  )}
                </Formik>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;