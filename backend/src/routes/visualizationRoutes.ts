import { Router } from 'express';
import {
  saveVisualization,
  getVisualizations,
  getVisualizationById,
  updateVisualization,
  deleteVisualization,
  duplicateVisualization,
  saveVisualizationValidation,
  updateVisualizationValidation,
  deleteVisualizationValidation,
  getByIdValidation,
  duplicateValidation,
} from '../controllers/visualizationController';
import { protect } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(protect);

router.post('/save', validate(saveVisualizationValidation), saveVisualization);
router.get('/', getVisualizations);
router.get('/:id', validate(getByIdValidation), getVisualizationById);
router.put('/:id', validate(updateVisualizationValidation), updateVisualization);
router.delete(
  '/:id',
  validate(deleteVisualizationValidation),
  deleteVisualization
);
router.post(
  '/:id/duplicate',
  validate(duplicateValidation),
  duplicateVisualization
);

export default router;
