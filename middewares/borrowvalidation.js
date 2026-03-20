import Joi from 'joi';
import { validateData } from './validation.js';

export const borrowSchema = Joi.object({
    member_id: Joi.number().integer().required().messages({
        'any.required': 'Le membre est obligatoire',
    }),
    book_id: Joi.number().integer().required().messages({
        'any.required': 'Le livre est obligatoire',
    }),
    due_date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).required().messages({
        'any.required': 'La date de retour prévue est obligatoire',
        'string.pattern.base': 'La date doit être au format YYYY-MM-DD',
    }),
});

export const validateBorrow = validateData(borrowSchema);
