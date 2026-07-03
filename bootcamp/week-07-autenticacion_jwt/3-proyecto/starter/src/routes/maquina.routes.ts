import { Router } from 'express';
import * as maquinaController from '../controllers/maquina.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.use(authMiddleware);

router.get('/', maquinaController.getAll);
router.get('/:id', maquinaController.getById);
router.post('/', maquinaController.create);
router.patch('/:id', maquinaController.update);
router.delete('/:id', maquinaController.remove);

export default router;
