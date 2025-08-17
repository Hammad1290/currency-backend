import { Router } from 'express';
import axios from 'axios';
import { Request, Response } from 'express';
require('dotenv').config();

const router = Router();

router.get('/rates', async (req: Request, res: Response) => {
  try {
    const { base_currency } = req.query;
    
    if (!base_currency) {
      return res.status(400).json({ error: 'Base currency is required' });
    }

    const response = await axios.get(`${process.env.CURRENCY_API_URL}`, {
      params: {
        apikey: process.env.CURRENCY_API_KEY,
        base_currency: base_currency
      }
    });

    res.json(response.data);
  } catch (error) {
    console.error('Error fetching currency rates:', error);
    res.status(500).json({ error: 'Failed to fetch currency rates' });
  }
});

export default router;