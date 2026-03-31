import Joi from 'joi';
import { validateData } from './validation.js';

export const borrowSchema = Joi.object({
    member_id: Joi.number().integer().required().messages({
        'any.required': 'Le membre est obligatoire',
    }),
    book_id: Joi.number().integer().required().messages({
        'any.required': 'Le livre est obligatoire',
    }),
    due_date: Joi.date().iso().required().messages({
    'any.required': 'La date de retour prévue est obligatoire',
    'date.format': 'La date doit être au format YYYY-MM-DD',
}),
});

export const validateBorrow = validateData(borrowSchema);
