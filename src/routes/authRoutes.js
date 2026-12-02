import { Router } from 'express';
import { celebrate } from 'celebrate';
import { fileURLToPath } from 'node:url';

import {
  loginUser,
  logoutUser,
  refreshUserSession,
  registerUser,
  requestResetEmail,
  resetPassword,
} from '../controllers/authController.js';
import {
  loginUserSchema,
  registerUserSchema,
  requestResetEmailSchema,
  resetPasswordSchema,
} from '../validations/authValidation.js';

const authRoutes = Router();
const resetPage = fileURLToPath(new URL('../pages/reset-password.html', import.meta.url));

authRoutes.get('/reset-password', (req, res) => {
  res.set({ 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' });
  res.sendFile(resetPage);
});

authRoutes.post('/auth/register', celebrate(registerUserSchema), registerUser);
authRoutes.post('/auth/login', celebrate(loginUserSchema), loginUser);
authRoutes.post('/auth/refresh', refreshUserSession);
authRoutes.post('/auth/logout', logoutUser);
authRoutes.post('/auth/request-reset-email', celebrate(requestResetEmailSchema), requestResetEmail);
authRoutes.post('/auth/reset-password', celebrate(resetPasswordSchema), resetPassword);

export default authRoutes;
