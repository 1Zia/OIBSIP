const User = require('../models/User');
const { sendEmail } = require('../utils/sendEmail');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified,
        address: user.address,
        phoneNumber: user.phoneNumber,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
exports.updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Update fields
    if (req.body.name) user.name = req.body.name;
    if (req.body.phoneNumber) user.phoneNumber = req.body.phoneNumber;
    if (req.body.address) user.address = req.body.address;
    if (req.body.email) {
      // Check if email is already in use by another user
      const existingUser = await User.findOne({ email: req.body.email });
      if (existingUser && existingUser._id.toString() !== req.user.id) {
        return res.status(400).json({
          success: false,
          message: 'Email already in use',
        });
      }
      
      // If email is changed, set isVerified to false and generate new verification token
      if (user.email !== req.body.email) {
        user.email = req.body.email;
        user.isVerified = false;
        const verificationToken = user.getVerificationToken();
        
        // Create verification URL
        const verificationUrl = `${req.protocol}://${req.get(
          'host'
        )}/api/auth/verify-email/${verificationToken}`;

        const message = `
          <h1>Email Verification</h1>
          <p>Please click on the link below to verify your new email:</p>
          <a href="${verificationUrl}" target="_blank">Verify Email</a>
        `;

        try {
          await sendEmail({
            email: user.email,
            subject: 'Email Verification',
            message,
          });
        } catch (err) {
          user.verificationToken = undefined;
          user.verificationTokenExpire = undefined;
          console.error('Email could not be sent', err);
        }
      }
    }

    await user.save();

    res.status(200).json({
      success: true,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified,
        address: user.address,
        phoneNumber: user.phoneNumber,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};