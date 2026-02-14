import express from 'express';
import {register, login} from '../controllers/authController.js';
import { registerSchema,loginSchema } from '../validators/authValidators.js';
import validator from '../middleware/validator.js';

const router = express.Router();

router.post('/register', validator(registerSchema), register);
router.post('/login', validator(loginSchema), login);

export default router;
