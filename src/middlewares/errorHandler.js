import { AppError } from '../errors/AppError.js';

export const validateIdParam = (req, res, next) => {
  const { id } = req.params;
  const parsedId = Number(id);
  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    return next(new AppError('El ID debe ser un número entero positivo', 400));
  }
  next();
};

export const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Error interno del servidor';

  if (err.code && typeof err.code === 'string' && err.code.startsWith('SQLITE_')) {
    statusCode = 400;
    message = `Error en base de datos: ${err.message}`;
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};