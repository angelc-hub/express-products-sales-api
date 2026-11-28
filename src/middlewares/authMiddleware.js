import jwt from 'jsonwebtoken';
import { AppError } from '../errors/AppError.js';

export const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new AppError('No se proporcionó token de autenticación (Bearer Token)', 401));
  }

  const token = authHeader.split(' ')[1];
  const secret = process.env.JWT_SECRET || 'super_secret_jwt_key_12345';

  try {
    const decoded = jwt.verify(token, secret);
    req.user = { id: decoded.id, email: decoded.email };
    next();
  } catch (error) {
    return next(new AppError('Token inválido o expirado', 401));
  }
};