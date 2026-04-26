import User from '../models/User.js';
import { ROLE_VALUES } from '../constants/roles.js';

export const listUsers = async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json({ users: users.map((u) => u.toSafeJSON()) });
};

export const updateUserRole = async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;
  if (!ROLE_VALUES.includes(role)) {
    return res.status(400).json({ message: 'Invalid role.' });
  }
  const user = await User.findByIdAndUpdate(id, { role }, { new: true });
  if (!user) return res.status(404).json({ message: 'User not found.' });
  res.json({ user: user.toSafeJSON() });
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  if (req.user._id.toString() === id) {
    return res.status(400).json({ message: 'You cannot delete yourself.' });
  }
  const user = await User.findByIdAndDelete(id);
  if (!user) return res.status(404).json({ message: 'User not found.' });
  res.json({ ok: true });
};
