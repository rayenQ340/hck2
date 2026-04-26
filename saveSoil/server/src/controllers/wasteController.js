import WasteDeclaration, { WASTE_TYPES, WASTE_STATUS } from '../models/WasteDeclaration.js';
import { ROLES } from '../constants/roles.js';

export const createDeclaration = async (req, res) => {
  try {
    const { type, description, pickupAddress, quantity, unit, pickupDate } = req.body;

    if (req.user.role !== ROLES.USER && req.user.role !== ROLES.CLINIQUE) {
      return res
        .status(403)
        .json({ message: 'Only users and cliniques can declare waste.' });
    }
    if (!type || !WASTE_TYPES.includes(type)) {
      return res.status(400).json({ message: 'Invalid waste type.' });
    }
    if (!pickupAddress) {
      return res.status(400).json({ message: 'Pickup address is required.' });
    }

    const payload = {
      user: req.user._id,
      source: req.user.role,
      type,
      description,
      pickupAddress,
    };

    if (req.user.role === ROLES.USER) {
      if (!req.file) {
        return res.status(400).json({ message: 'An image of the waste is required.' });
      }
      payload.imageUrl = `/uploads/${req.file.filename}`;
    } else {
      // clinique
      const qty = Number(quantity);
      if (!qty || qty <= 0) {
        return res.status(400).json({ message: 'Quantity must be greater than 0.' });
      }
      if (!unit || !['kg', 'L', 'units'].includes(unit)) {
        return res.status(400).json({ message: 'Invalid unit.' });
      }
      if (!pickupDate) {
        return res.status(400).json({ message: 'Preferred pickup date is required.' });
      }
      payload.quantity = qty;
      payload.unit = unit;
      payload.pickupDate = pickupDate;
    }

    const declaration = await WasteDeclaration.create(payload);
    res.status(201).json({ declaration });
  } catch (err) {
    console.error('createDeclaration error', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

export const listMyDeclarations = async (req, res) => {
  // Only return declarations matching the requester's current role
  const declarations = await WasteDeclaration.find({
    user: req.user._id,
    source: req.user.role,
  }).sort({ createdAt: -1 });
  res.json({ declarations });
};

export const listAllDeclarations = async (req, res) => {
  const filter = {};
  if (req.query.source && ['user', 'clinique'].includes(req.query.source)) {
    filter.source = req.query.source;
  }
  const declarations = await WasteDeclaration.find(filter)
    .populate('user', 'name email role')
    .sort({ createdAt: -1 });
  res.json({ declarations });
};

export const updateDeclarationStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  if (!WASTE_STATUS.includes(status)) {
    return res.status(400).json({ message: 'Invalid status.' });
  }
  const declaration = await WasteDeclaration.findByIdAndUpdate(
    id,
    { status, handledBy: req.user._id },
    { new: true }
  );
  if (!declaration) return res.status(404).json({ message: 'Not found.' });
  res.json({ declaration });
};

export const deleteDeclaration = async (req, res) => {
  const { id } = req.params;
  const declaration = await WasteDeclaration.findById(id);
  if (!declaration) return res.status(404).json({ message: 'Not found.' });

  // Owner can delete only if pending; admin can always delete
  const isOwner = declaration.user.toString() === req.user._id.toString();
  const isAdmin = req.user.role === ROLES.ADMIN;
  if (!isAdmin && (!isOwner || declaration.status !== 'pending')) {
    return res.status(403).json({ message: 'Cannot delete this declaration.' });
  }

  await declaration.deleteOne();
  res.json({ ok: true });
};
