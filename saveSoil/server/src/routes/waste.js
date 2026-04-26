import { Router } from 'express';
import { auth, requireRole } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { ROLES } from '../constants/roles.js';
import {
  createDeclaration,
  listMyDeclarations,
  listAllDeclarations,
  updateDeclarationStatus,
  deleteDeclaration,
} from '../controllers/wasteController.js';

const router = Router();

router.use(auth);

// User endpoints
router.post('/', upload.single('image'), createDeclaration);
router.get('/mine', listMyDeclarations);
router.delete('/:id', deleteDeclaration);

// Clinique + Admin endpoints
router.get('/', requireRole(ROLES.CLINIQUE, ROLES.ADMIN), listAllDeclarations);
router.patch('/:id/status', requireRole(ROLES.CLINIQUE, ROLES.ADMIN), updateDeclarationStatus);

export default router;
