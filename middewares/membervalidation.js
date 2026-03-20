import Joi from 'joi';
import { validateData } from './validation.js';

export const memberSchema = Joi.object({
    first_name: Joi.string().min(1).max(100).required().messages({
        'any.required': 'Le prénom est obligatoire',
    }),
    last_name: Joi.string().min(1).max(100).required().messages({
        'any.required': 'Le nom est obligatoire',
    }),
    email: Joi.string().email().allow('', null).optional(),
    phone: Joi.string().max(20).allow('', null).optional(),
    address: Joi.string().max(500).allow('', null).optional(),
    membership_date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).allow('', null).optional(),
    status: Joi.string().valid('active', 'inactive').optional(),
});

export const memberUpdateSchema = Joi.object({
    first_name: Joi.string().min(1).max(100).optional(),
    last_name: Joi.string().min(1).max(100).optional(),
    email: Joi.string().email().allow('', null).optional(),
    phone: Joi.string().max(20).allow('', null).optional(),
    address: Joi.string().max(500).allow('', null).optional(),
    membership_date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).allow('', null).optional(),
    status: Joi.string().valid('active', 'inactive').optional(),
});

export const validateMember = validateData(memberSchema);
export const validateMemberUpdate = validateData(memberUpdateSchema);
