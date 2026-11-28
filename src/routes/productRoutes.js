import { Router } from 'express';
import * as productController from '../controllers/productController.js';
import { validateIdParam } from '../middlewares/errorHandler.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Obtener los productos del usuario autenticado
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de productos obtenida exitosamente
 *       401:
 *         description: No autorizado
 *       500:
 *         description: Error interno del servidor
 *   post:
 *     summary: Crear un nuevo producto para el usuario autenticado
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - sku
 *               - name
 *               - price
 *               - stock
 *             properties:
 *               sku:
 *                 type: string
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Producto creado exitosamente
 *       400:
 *         description: Datos de entrada inválidos o SKU duplicado
 *       401:
 *         description: No autorizado
 *       500:
 *         description: Error interno del servidor
 */
router.route('/')
  .get(productController.getProducts)
  .post(productController.createProduct);

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Obtener un producto del usuario por ID
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Producto encontrado
 *       401:
 *         description: No autorizado
 *       404:
 *         description: Producto no encontrado o no pertenece al usuario
 *   put:
 *     summary: Actualizar un producto propio (Reemplazo completo)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - sku
 *               - name
 *               - price
 *               - stock
 *             properties:
 *               sku:
 *                 type: string
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Producto actualizado exitosamente
 *       401:
 *         description: No autorizado
 *       404:
 *         description: Producto no encontrado o no pertenece al usuario
 *   patch:
 *     summary: Actualizar parcialmente un producto propio
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sku:
 *                 type: string
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Producto actualizado parcialmente
 *       401:
 *         description: No autorizado
 *       404:
 *         description: Producto no encontrado o no pertenece al usuario
 *   delete:
 *     summary: Eliminar un producto propio
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Producto eliminado exitosamente
 *       401:
 *         description: No autorizado
 *       404:
 *         description: Producto no encontrado o no pertenece al usuario
 */
router.route('/:id')
  .all(validateIdParam)
  .get(productController.getProductById)
  .put(productController.updateProduct)
  .patch(productController.patchProduct)
  .delete(productController.deleteProduct);

export default router;