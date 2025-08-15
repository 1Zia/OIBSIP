const nodemailer = require('nodemailer');

/**
 * Send an email using nodemailer
 * @param {Object} options - Email options
 * @param {string} options.email - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.message - Email message (HTML)
 */
exports.sendEmail = async (options) => {
  // Create a transporter
  const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE,
    auth: {
      user: process.env.EMAIL_USERNAME,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  // Define email options
  const mailOptions = {
    from: `Pizza Delivery <${process.env.EMAIL_FROM}>`,
    to: options.email,
    subject: options.subject,
    html: options.message,
  };

  // Send email
  await transporter.sendMail(mailOptions);
};

/**
 * Send inventory threshold notification to admin
 * @param {Object} options - Notification options
 * @param {string} options.component - Component type (base, sauce, cheese, veggies, meat)
 * @param {string} options.name - Component name
 * @param {number} options.currentStock - Current stock level
 * @param {number} options.threshold - Threshold level
 */
exports.sendInventoryNotification = async (options) => {
  const adminEmail = process.env.ADMIN_EMAIL;
  
  // Create a transporter
  const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE,
    auth: {
      user: process.env.EMAIL_USERNAME,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  // Define email options
  const mailOptions = {
    from: `Pizza Delivery <${process.env.EMAIL_FROM}>`,
    to: adminEmail,
    subject: `Low Inventory Alert: ${options.name}`,
    html: `
      <h1>Low Inventory Alert</h1>
      <p>The following item has reached below the threshold level:</p>
      <ul>
        <li><strong>Component Type:</strong> ${options.component}</li>
        <li><strong>Item Name:</strong> ${options.name}</li>
        <li><strong>Current Stock:</strong> ${options.currentStock}</li>
        <li><strong>Threshold Level:</strong> ${options.threshold}</li>
      </ul>
      <p>Please restock this item as soon as possible to avoid any disruption in service.</p>
    `,
  };

  // Send email
  await transporter.sendMail(mailOptions);
};

/**
 * Send order status update notification to user
 * @param {Object} options - Notification options
 * @param {string} options.email - User email
 * @param {string} options.orderId - Order ID
 * @param {string} options.status - New order status
 */
exports.sendOrderStatusUpdate = async (options) => {
  // Create a transporter
  const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE,
    auth: {
      user: process.env.EMAIL_USERNAME,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  // Define status messages
  const statusMessages = {
    'received': 'Your order has been received by our team.',
    'in-kitchen': 'Your pizza is being prepared in our kitchen.',
    'out-for-delivery': 'Your order is out for delivery.',
    'delivered': 'Your order has been delivered. Enjoy your pizza!',
    'cancelled': 'Your order has been cancelled.',
  };

  // Define email options
  const mailOptions = {
    from: `Pizza Delivery <${process.env.EMAIL_FROM}>`,
    to: options.email,
    subject: `Order Update: ${options.orderId}`,
    html: `
      <h1>Order Status Update</h1>
      <p>Your order #${options.orderId} has been updated:</p>
      <p><strong>New Status:</strong> ${options.status}</p>
      <p>${statusMessages[options.status] || 'Your order status has been updated.'}</p>
      <p>Thank you for choosing Pizza Delivery!</p>
    `,
  };

  // Send email
  await transporter.sendMail(mailOptions);
};