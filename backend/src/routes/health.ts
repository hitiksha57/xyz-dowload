import { Router, type Request, type Response } from 'express';
import { isDatabaseConnected } from '../config/db';

const router = Router();

router.get('/', (_req: Request, res: Response): void => {
  const connected = isDatabaseConnected();

  res.status(connected ? 200 : 503).json({
    status: connected ? 'ok' : 'error',
    database: connected ? 'connected' : 'disconnected',
  });
});

export default router;
