import { run, get, all } from '../config/db.js';
import { AppError } from '../errors/AppError.js';

export const getAllProducts = async (userId) => {
  return await all('SELECT * FROM products WHERE user_id = ? ORDER BY id DESC', [userId]);
};

export const getProductById = async (id, userId) => {
  const product = await get('SELECT * FROM products WHERE id = ? AND user_id = ?', [id, userId]);
  if (!product) {
    throw new AppError('Producto no encontrado o no pertenece al usuario', 404);
  }
  return product;
};

export const createProduct = async (data, userId) => {
  const { sku, name, description, price, stock } = data;
  
  if (!sku || typeof sku !== 'string' || !sku.trim()) {
    throw new AppError('El campo sku es obligatorio y debe ser un texto válido', 400);
  }
  if (!name || typeof name !== 'string' || !name.trim()) {
    throw new AppError('El campo name es obligatorio y debe ser un texto válido', 400);
  }
  if (price === undefined || typeof price !== 'number' || price < 0) {
    throw new AppError('El precio debe ser un número mayor o igual a 0', 400);
  }
  if (stock === undefined || !Number.isInteger(stock) || stock < 0) {
    throw new AppError('El stock debe ser un número entero mayor o igual a 0', 400);
  }

  const result = await run(
    'INSERT INTO products (user_id, sku, name, description, price, stock) VALUES (?, ?, ?, ?, ?, ?)',
    [userId, sku.trim().toUpperCase(), name.trim(), description ? description.trim() : '', price, stock]
  );
  return await getProductById(result.lastID, userId);
};

export const updateProduct = async (id, data, userId) => {
  await getProductById(id, userId);

  const { sku, name, description, price, stock } = data;
  if (!sku || typeof sku !== 'string' || !sku.trim()) {
    throw new AppError('Para PUT el campo sku es obligatorio', 400);
  }
  if (!name || typeof name !== 'string' || !name.trim()) {
    throw new AppError('Para PUT el campo name es obligatorio', 400);
  }
  if (price === undefined || typeof price !== 'number' || price < 0) {
    throw new AppError('El precio debe ser un número mayor o igual a 0', 400);
  }
  if (stock === undefined || !Number.isInteger(stock) || stock < 0) {
    throw new AppError('El stock debe ser un número entero mayor o igual a 0', 400);
  }

  await run(
    `UPDATE products 
     SET sku = ?, name = ?, description = ?, price = ?, stock = ?, updated_at = CURRENT_TIMESTAMP 
     WHERE id = ? AND user_id = ?`,
    [sku.trim().toUpperCase(), name.trim(), description ? description.trim() : '', price, stock, id, userId]
  );
  return await getProductById(id, userId);
};

export const patchProduct = async (id, data, userId) => {
  const existingProduct = await getProductById(id, userId);

  const sku = data.sku !== undefined ? data.sku : existingProduct.sku;
  const name = data.name !== undefined ? data.name : existingProduct.name;
  const description = data.description !== undefined ? data.description : existingProduct.description;
  const price = data.price !== undefined ? data.price : existingProduct.price;
  const stock = data.stock !== undefined ? data.stock : existingProduct.stock;

  if (typeof sku !== 'string' || !sku.trim()) {
    throw new AppError('El sku debe ser un texto válido', 400);
  }
  if (typeof name !== 'string' || !name.trim()) {
    throw new AppError('El name debe ser un texto válido', 400);
  }
  if (typeof price !== 'number' || price < 0) {
    throw new AppError('El precio debe ser un número mayor o igual a 0', 400);
  }
  if (!Number.isInteger(stock) || stock < 0) {
    throw new AppError('El stock debe ser un número entero mayor o igual a 0', 400);
  }

  await run(
    `UPDATE products 
     SET sku = ?, name = ?, description = ?, price = ?, stock = ?, updated_at = CURRENT_TIMESTAMP 
     WHERE id = ? AND user_id = ?`,
    [sku.trim().toUpperCase(), typeof name === 'string' ? name.trim() : name, typeof description === 'string' ? description.trim() : description, price, stock, id, userId]
  );
  return await getProductById(id, userId);
};

export const deleteProduct = async (id, userId) => {
  await getProductById(id, userId);
  await run('DELETE FROM products WHERE id = ? AND user_id = ?', [id, userId]);
  return { message: 'Producto eliminado correctamente' };
};