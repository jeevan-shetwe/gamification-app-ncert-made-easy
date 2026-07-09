const { models } = require('../../config/sequelize');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

// Generate 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Transporter for nodemailer
// You will need to add SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS to .env
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const register = async (req, res) => {
  try {
    const { first_name, last_name, username, email, password, role } = req.body;

    const existingUser = await models.users.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'Email is already registered' });
    }

    const existingUsername = await models.users.findOne({ where: { username } });
    if (existingUsername) {
      return res.status(400).json({ message: 'Username is already taken' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = generateOTP();
    // Expiry 15 mins from now
    const otpExpiry = new Date(Date.now() + 15 * 60 * 1000); 

    const newUser = await models.users.create({
      first_name,
      last_name,
      username,
      email,
      password: hashedPassword,
      role: role || 'student',
      otp_code: otp,
      otp_expiry: otpExpiry,
      is_verified: false,
      is_active: true
    });

    // Send OTP Email
    if (process.env.SMTP_USER) {
      await transporter.sendMail({
        from: `"Gamified Learning" <${process.env.SMTP_USER}>`,
        to: email,
        subject: 'Verify Your Account - OTP',
        text: `Your OTP is ${otp}. It will expire in 15 minutes.`,
      });
    } else {
      console.log(`[DEBUG] OTP for ${email} is ${otp}`);
    }

    res.status(201).json({ message: 'Registration successful. Please check your email for OTP.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during registration', error: error.message });
  }
};

const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await models.users.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.is_verified) {
      return res.status(400).json({ message: 'User is already verified' });
    }

    if (user.otp_code !== otp) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    if (new Date() > new Date(user.otp_expiry)) {
      return res.status(400).json({ message: 'OTP has expired' });
    }

    user.is_verified = true;
    user.otp_code = null;
    user.otp_expiry = null;
    await user.save();

    res.status(200).json({ message: 'Email verified successfully. You can now login.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during verification' });
  }
};

const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    
    const user = await models.users.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: 'User not found with this email' });
    }

    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 15 * 60 * 1000); 

    user.otp_code = otp;
    user.otp_expiry = otpExpiry;
    await user.save();

    if (process.env.SMTP_USER) {
      await transporter.sendMail({
        from: `"Gamified Learning" <${process.env.SMTP_USER}>`,
        to: email,
        subject: 'Password Reset - OTP',
        text: `Your OTP for password reset is ${otp}. It will expire in 15 minutes.`,
      });
    } else {
      console.log(`[DEBUG] Password reset OTP for ${email} is ${otp}`);
    }

    res.status(200).json({ message: 'OTP sent to your email.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during forgot password' });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { email, otp, new_password } = req.body;

    const user = await models.users.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.otp_code !== otp) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    if (new Date() > new Date(user.otp_expiry)) {
      return res.status(400).json({ message: 'OTP has expired' });
    }

    const hashedPassword = await bcrypt.hash(new_password, 10);
    user.password = hashedPassword;
    user.otp_code = null;
    user.otp_expiry = null;
    await user.save();

    res.status(200).json({ message: 'Password reset successfully. You can now login.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during password reset' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await models.users.findOne({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    if (!user.is_verified) {
      return res.status(403).json({ message: 'Please verify your email using OTP first' });
    }

    if (!user.is_active) {
      return res.status(403).json({ message: 'Account is deactivated' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role, email: user.email },
      process.env.JWT_SECRET || 'super_secret',
      { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
    );

    let wallet = await models.student_wallet.findOne({ where: { student_id: user.id } });
    if (!wallet && user.role === 'student') {
      wallet = await models.student_wallet.create({ student_id: user.id, total_xp: 0, total_coins: 0, current_streak: 1, longest_streak: 1 });
    }

    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        first_name: user.first_name,
        last_name: user.last_name,
        username: user.username,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        phone: user.phone,
        xp: wallet ? wallet.total_xp : 0
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during login' });
  }
};

const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { first_name, last_name, username, phone } = req.body;
    
    const user = await models.users.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (username && username !== user.username) {
      const existing = await models.users.findOne({ where: { username } });
      if (existing) {
        return res.status(400).json({ message: 'Username is already taken' });
      }
      user.username = username;
    }

    if (first_name) user.first_name = first_name;
    if (last_name) user.last_name = last_name;
    if (phone) user.phone = phone;

    if (req.file) {
      // Store image as base64 string directly in the database
      const base64Image = req.file.buffer.toString('base64');
      user.avatar = `data:${req.file.mimetype};base64,${base64Image}`;
    }

    await user.save();

    res.status(200).json({
      message: 'Profile updated successfully',
      user: {
        id: user.id,
        first_name: user.first_name,
        last_name: user.last_name,
        username: user.username,
        email: user.email,
        role: user.role,
        phone: user.phone,
        avatar: user.avatar
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error updating profile' });
  }
};

module.exports = {
  register,
  verifyOTP,
  forgotPassword,
  resetPassword,
  login,
  updateProfile
};
