import Joi from 'joi';
import { validateData } from './validation.js';

export const bookSchema = Joi.object({
    title: Joi.string().min(1).max(255).required().messages({
        'any.required': 'Le titre est obligatoire',
    }),
    author: Joi.string().min(1).max(255).required().messages({
        'any.required': "L'auteur est obligatoire",
    }),
    isbn: Joi.string().max(20).allow('', null).optional(),
    category_id: Joi.number().integer().required().messages({
        'any.required': 'La catégorie est obligatoire',
    }),
    quantity: Joi.number().integer().min(1).required().messages({
        'any.required': 'La quantité est obligatoire',
        'number.min': 'La quantité doit être au moins 1',
    }),
    available_quantity: Joi.number().integer().min(0).optional(),
    description: Joi.string().max(1000).allow('', null).optional(),
});

export const bookUpdateSchema = Joi.object({
    title: Joi.string().min(1).max(255).optional(),
    author: Joi.string().min(1).max(255).optional(),
    isbn: Joi.string().max(20).allow('', null).optional(),
    category_id: Joi.number().integer().optional(),
    quantity: Joi.number().integer().min(1).optional(),
    available_quantity: Joi.number().integer().min(0).optional(),
    description: Joi.string().max(1000).allow('', null).optional(),
});

export const validateBook = validateData(bookSchema);
export const validateBookUpdate = validateData(bookUpdateSchema);
