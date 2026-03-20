import Joi from 'joi';
import { validateData } from './validation.js';

export const categorySchema = Joi.object({
    name: Joi.string().min(2).max(100).required().messages({
        'string.empty': 'Le nom de la catégorie est obligatoire',
        'string.min': 'Le nom doit contenir au moins 2 caractères',
        'any.required': 'Le nom est obligatoire',
    }),
    description: Joi.string().max(500).allow('', null).optional(),
});

export const validateCategory = validateData(categorySchema);
