import { Router } from 'express';
import { register, login, me } from '../controllers/authController.js';
import { auth, requireRole } from '../middleware/auth.js';
import { ROLES } from '../constants/roles.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', auth, me);

// Example role-protected routes
router.get('/admin/ping', auth, requireRole(ROLES.ADMIN), (req, res) =>
  res.json({ ok: true, scope: 'admin' })
);
router.get('/clinique/ping', auth, requireRole(ROLES.CLINIQUE, ROLES.ADMIN), (req, res) =>
  res.json({ ok: true, scope: 'clinique' })
);
router.get('/user/ping', auth, requireRole(ROLES.USER, ROLES.CLINIQUE, ROLES.ADMIN), (req, res) =>
  res.json({ ok: true, scope: 'user' })
);

export default router;
