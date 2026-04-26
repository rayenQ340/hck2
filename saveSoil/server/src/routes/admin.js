import { Router } from 'express';
import { auth, requireRole } from '../middleware/auth.js';
import { ROLES } from '../constants/roles.js';
import { listUsers, updateUserRole, deleteUser } from '../controllers/adminController.js';

const router = Router();

router.use(auth, requireRole(ROLES.ADMIN));

router.get('/users', listUsers);
router.patch('/users/:id/role', updateUserRole);
router.delete('/users/:id', deleteUser);

export default router;
