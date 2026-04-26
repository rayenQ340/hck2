import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { ROLES, ROLE_VALUES } from '../constants/roles.js';

const signToken = (user) =>
  jwt.sign({ sub: user._id.toString(), role: user.role }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });

export const register = async (req, res) => {
  try {
    const { name, email, password, role, cliniqueName, adminCode } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    let finalRole = ROLES.USER;
    if (role && ROLE_VALUES.includes(role)) {
      if (role === ROLES.ADMIN) {
        const expected = process.env.ADMIN_INVITE_CODE;
        if (!expected || adminCode !== expected) {
          return res
            .status(403)
            .json({ message: 'Invalid or missing admin invite code.' });
        }
      }
      finalRole = role;
    }

    if (finalRole === ROLES.CLINIQUE && !cliniqueName) {
      return res.status(400).json({ message: 'Clinique name is required.' });
    }

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(409).json({ message: 'Email already registered.' });

    const user = await User.create({
      name,
      email,
      password,
      role: finalRole,
      cliniqueName: finalRole === ROLES.CLINIQUE ? cliniqueName : undefined,
    });

    const token = signToken(user);
    return res.status(201).json({ token, user: user.toSafeJSON() });
  } catch (err) {
    console.error('register error', err);
    return res.status(500).json({ message: 'Server error.' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) return res.status(401).json({ message: 'Invalid credentials.' });

    const ok = await user.comparePassword(password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials.' });

    const token = signToken(user);
    return res.json({ token, user: user.toSafeJSON() });
  } catch (err) {
    console.error('login error', err);
    return res.status(500).json({ message: 'Server error.' });
  }
};

export const me = async (req, res) => {
  return res.json({ user: req.user.toSafeJSON() });
};
