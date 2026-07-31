import { Response, NextFunction } from 'express';
import { body, param } from 'express-validator';
import {
  SavedVisualization,
  ModuleType,
} from '../models/SavedVisualization';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { AuthRequest } from '../middleware/auth';
import { AppError } from '../middleware/errorHandler';

const MODULE_TYPES: ModuleType[] = [
  'sorting',
  'linked-list',
  'stack',
  'queue',
  'binary-tree',
  'bst',
  'heap',
  'graph',
  'path-finding',
];

const idValidation = [
  param('id').isMongoId().withMessage('Invalid visualization ID'),
];

export const saveVisualizationValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 100 })
    .withMessage('Title cannot exceed 100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),
  body('module')
    .notEmpty()
    .withMessage('Module is required')
    .isIn(MODULE_TYPES)
    .withMessage('Invalid module type'),
  body('algorithm').optional().isString().trim().isLength({ max: 100 }),
  body('state')
    .notEmpty()
    .withMessage('State is required')
    .isObject()
    .withMessage('State must be an object'),
  body('thumbnail').optional().isString(),
  // backward-compatible aliases
  body('input').optional().isObject(),
  body('algorithmType').optional().isIn(MODULE_TYPES),
];

export const updateVisualizationValidation = [
  ...idValidation,
  body('title')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Title cannot be empty')
    .isLength({ max: 100 }),
  body('description').optional().trim().isLength({ max: 500 }),
  body('algorithm').optional().isString().trim().isLength({ max: 100 }),
  body('state').optional().isObject(),
  body('thumbnail').optional().isString(),
];

export const deleteVisualizationValidation = idValidation;
export const getByIdValidation = idValidation;
export const duplicateValidation = idValidation;

const assertOwner = (
  visualization: { userId: { toString(): string } },
  userId: string
): boolean => visualization.userId.toString() === userId;

export const saveVisualization = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) throw new AppError('User not found', 404);

    const moduleType: ModuleType =
      req.body.module || req.body.algorithmType || req.body.algorithm;
    const state = req.body.state || req.body.input || {};
    const algorithmName =
      typeof req.body.algorithm === 'string' &&
      !MODULE_TYPES.includes(req.body.algorithm)
        ? req.body.algorithm
        : req.body.algorithmName || '';

    if (!MODULE_TYPES.includes(moduleType)) {
      sendError(res, 400, 'Invalid module type');
      return;
    }

    const visualization = await SavedVisualization.create({
      userId: req.user._id,
      title: req.body.title || 'Untitled Visualization',
      description: req.body.description || '',
      module: moduleType,
      algorithm: algorithmName || String(req.body.subAlgorithm || ''),
      state,
      thumbnail: req.body.thumbnail || '',
    });

    sendSuccess(res, 201, 'Visualization saved successfully', {
      visualization,
    });
  } catch (error) {
    next(error);
  }
};

export const getVisualizations = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) throw new AppError('User not found', 404);

    const visualizations = await SavedVisualization.find({
      userId: req.user._id,
    }).sort({ createdAt: -1 });

    sendSuccess(res, 200, 'Visualizations retrieved successfully', {
      visualizations,
      count: visualizations.length,
    });
  } catch (error) {
    next(error);
  }
};

export const getVisualizationById = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) throw new AppError('User not found', 404);

    const visualization = await SavedVisualization.findById(req.params.id);
    if (!visualization) {
      sendError(res, 404, 'Visualization not found');
      return;
    }
    if (!assertOwner(visualization, req.user._id.toString())) {
      sendError(res, 403, 'Not authorized');
      return;
    }

    sendSuccess(res, 200, 'Visualization retrieved successfully', {
      visualization,
    });
  } catch (error) {
    next(error);
  }
};

export const updateVisualization = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) throw new AppError('User not found', 404);

    const visualization = await SavedVisualization.findById(req.params.id);
    if (!visualization) {
      sendError(res, 404, 'Visualization not found');
      return;
    }
    if (!assertOwner(visualization, req.user._id.toString())) {
      sendError(res, 403, 'Not authorized');
      return;
    }

    if (req.body.title !== undefined) visualization.title = req.body.title;
    if (req.body.description !== undefined)
      visualization.description = req.body.description;
    if (req.body.algorithm !== undefined)
      visualization.algorithm = req.body.algorithm;
    if (req.body.state !== undefined) visualization.state = req.body.state;
    if (req.body.thumbnail !== undefined)
      visualization.thumbnail = req.body.thumbnail;

    await visualization.save();

    sendSuccess(res, 200, 'Visualization updated successfully', {
      visualization,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteVisualization = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) throw new AppError('User not found', 404);

    const visualization = await SavedVisualization.findById(req.params.id);
    if (!visualization) {
      sendError(res, 404, 'Visualization not found');
      return;
    }
    if (!assertOwner(visualization, req.user._id.toString())) {
      sendError(res, 403, 'Not authorized to delete this visualization');
      return;
    }

    await visualization.deleteOne();
    sendSuccess(res, 200, 'Visualization deleted successfully');
  } catch (error) {
    next(error);
  }
};

export const duplicateVisualization = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) throw new AppError('User not found', 404);

    const original = await SavedVisualization.findById(req.params.id);
    if (!original) {
      sendError(res, 404, 'Visualization not found');
      return;
    }
    if (!assertOwner(original, req.user._id.toString())) {
      sendError(res, 403, 'Not authorized');
      return;
    }

    const visualization = await SavedVisualization.create({
      userId: req.user._id,
      title: `${original.title} (Copy)`,
      description: original.description,
      module: original.module,
      algorithm: original.algorithm,
      state: original.state,
      thumbnail: original.thumbnail,
    });

    sendSuccess(res, 201, 'Visualization duplicated successfully', {
      visualization,
    });
  } catch (error) {
    next(error);
  }
};
