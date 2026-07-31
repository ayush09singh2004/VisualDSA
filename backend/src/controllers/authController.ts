import { Response, NextFunction } from 'express';
import { body } from 'express-validator';
import { User } from '../models/User';
import { generateToken } from '../utils/generateToken';
import { sendSuccess, sendError } from '../utils/apiResponse';
import { AuthRequest } from '../middleware/auth';
import { AppError } from '../middleware/errorHandler';

export const registerValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
];

export const loginValidation = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

export const updateProfileValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('avatar')
    .optional()
    .isString()
    .withMessage('Avatar must be a string'),
];

const formatUser = (user: {
  _id: { toString(): string };
  name: string;
  email: string;
  avatar?: string;
  createdAt: Date;
}) => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
  avatar: user.avatar || '',
  createdAt: user.createdAt,
});

export const register = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      sendError(res, 409, 'User already exists with this email');
      return;
    }

    const user = await User.create({ name, email, password });
    const token = generateToken(user._id.toString());

    sendSuccess(res, 201, 'Registration successful', {
      user: formatUser(user),
      token,
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      sendError(res, 401, 'Invalid email or password');
      return;
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      sendError(res, 401, 'Invalid email or password');
      return;
    }

    const token = generateToken(user._id.toString());

    sendSuccess(res, 200, 'Login successful', {
      user: formatUser(user),
      token,
    });
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      throw new AppError('User not found', 404);
    }

    sendSuccess(res, 200, 'Profile retrieved successfully', {
      user: formatUser(req.user),
    });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      throw new AppError('User not found', 404);
    }

    const { name, avatar } = req.body;

    if (name !== undefined) req.user.name = name;
    if (avatar !== undefined) req.user.avatar = avatar;

    await req.user.save();

    sendSuccess(res, 200, 'Profile updated successfully', {
      user: formatUser(req.user),
    });
  } catch (error) {
    next(error);
  }
};
