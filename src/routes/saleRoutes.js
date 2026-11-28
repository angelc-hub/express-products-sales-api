import { Router } from 'express';
import * as saleController from '../controllers/saleController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

/**
 * @swagger
 * /api/sales:
 *   get:
 *     summary: Obtener el historial de ventas del usuario autenticado
 *     tags: [Sales]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de ventas obtenida exitosamente
 *       401:
 *         description: No autorizado
 *   post:
 *     summary: Registrar una nueva venta
 *     tags: [Sales]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - product_id
 *               - quantity
 *             properties:
 *               product_id:
 *                 type: integer
 *                 example: 1
 *               quantity:
 *                 type: integer
 *                 example: 2
 *     responses:
 *       201:
 *         description: Venta registrada exitosamente
 *       400:
 *         description: Stock insuficiente o datos inválidos
 *       401:
 *         description: No autorizado
 *       404:
 *         description: Producto no encontrado o no pertenece al usuario
 */
router.route('/')
  .get(saleController.getSales)
  .post(saleController.createSale);

export default router;