import { Router } from 'express';
import * as servicesController from '../controllers/services.controller.js';

const router = Router();

router.get('/', servicesController.getAll);
router.get('/:id', servicesController.getOne);

export default router;
