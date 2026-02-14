import express from 'express';
import validator from '../middleware/validator.js';
import validateObjectId from '../middleware/validateObjectId.js';
import { createUserSchema, updateUserSchema } from '../validators/userValidators.js';
import { createUser, getAllUsers,  updateUser, deleteUser } from '../controllers/userController.js';
import { requireAuth } from '../middleware/auth.js';
import { authorizations } from '../middleware/role.js';
const router = express.Router();

router.post('/', requireAuth, authorizations('admin'), validator(createUserSchema), createUser);
router.get('/', requireAuth, authorizations('admin'), getAllUsers);
router.put('/:id', requireAuth, authorizations('admin'), validateObjectId, validator(updateUserSchema), updateUser);
router.delete('/:id', requireAuth, authorizations('admin'), validateObjectId, deleteUser);
export default router;