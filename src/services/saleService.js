import { run, get, all } from '../config/db.js';
import { AppError } from '../errors/AppError.js';
import { getProductById } from './productService.js';

export const createSale = async (userId, { product_id, quantity }) => {
  const parsedProductId = Number(product_id);
  if (!product_id || !Number.isInteger(parsedProductId) || parsedProductId <= 0) {
    throw new AppError('El campo product_id debe ser un entero positivo válido', 400);
  }
  if (!quantity || !Number.isInteger(quantity) || quantity <= 0) {
    throw new AppError('La cantidad debe ser un entero mayor que 0', 400);
  }

  const product = await getProductById(parsedProductId, userId);

  if (product.stock < quantity) {
    throw new AppError(`Stock insuficiente. Stock disponible: ${product.stock}, solicitado: ${quantity}`, 400);
  }

  const unitPrice = product.price;
  const total = unitPrice * quantity;

  await run(
    'UPDATE products SET stock = stock - ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?',
    [quantity, parsedProductId, userId]
  );

  const result = await run(
    'INSERT INTO sales (user_id, product_id, quantity, unit_price, total) VALUES (?, ?, ?, ?, ?)',
    [userId, parsedProductId, quantity, unitPrice, total]
  );

  const sale = await get('SELECT * FROM sales WHERE id = ?', [result.lastID]);
  return {
    ...sale,
    product_name: product.name,
    product_sku: product.sku,
  };
};

export const getSalesByUser = async (userId) => {
  return await all(
    `SELECT s.*, p.name as product_name, p.sku as product_sku 
     FROM sales s 
     JOIN products p ON s.product_id = p.id 
     WHERE s.user_id = ? 
     ORDER BY s.id DESC`,
    [userId]
  );
};