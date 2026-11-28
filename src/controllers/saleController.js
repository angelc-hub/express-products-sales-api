import * as saleService from '../services/saleService.js';

export const createSale = async (req, res, next) => {
  try {
    const sale = await saleService.createSale(req.user.id, req.body);
    res.status(201).json({ success: true, data: sale });
  } catch (error) {
    next(error);
  }
};

export const getSales = async (req, res, next) => {
  try {
    const sales = await saleService.getSalesByUser(req.user.id);
    res.status(200).json({ success: true, data: sales });
  } catch (error) {
    next(error);
  }
};