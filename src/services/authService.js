import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { run, get } from '../config/db.js';
import { AppError } from '../errors/AppError.js';

export const register = async ({ name, email, password }) => {
  if (!name || typeof name !== 'string' || !name.trim()) {
    throw new AppError('El nombre es obligatorio', 400);
  }
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    throw new AppError('Proporcione un email válido', 400);
  }
  if (!password || typeof password !== 'string' || password.length < 6) {
    throw new AppError('La contraseña debe tener al menos 6 caracteres', 400);
  }

  const existingUser = await get('SELECT id FROM users WHERE email = ?', [email.trim().toLowerCase()]);
  if (existingUser) {
    throw new AppError('El email ya se encuentra registrado', 400);
  }

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);

  const result = await run(
    'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
    [name.trim(), email.trim().toLowerCase(), passwordHash]
  );

  const user = await get('SELECT id, name, email, created_at FROM users WHERE id = ?', [result.lastID]);
  return user;
};

export const login = async ({ email, password }) => {
  if (!email || !password) {
    throw new AppError('Email y contraseña son obligatorios', 400);
  }

  const user = await get('SELECT * FROM users WHERE email = ?', [email.trim().toLowerCase()]);
  if (!user) {
    throw new AppError('Credenciales inválidas', 401);
  }

  const isMatch = await bcrypt.compare(password, user.password_hash);
  if (!isMatch) {
    throw new AppError('Credenciales inválidas', 401);
  }

  const secret = process.env.JWT_SECRET || 'super_secret_jwt_key_12345';
  const expiresIn = process.env.JWT_EXPIRES_IN || '24h';

  const token = jwt.sign({ id: user.id, email: user.email }, secret, { expiresIn });

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
    token,
  };
};