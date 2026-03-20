import Joi from 'joi';
import { validateData } from './validation.js';

export const registerSchema = Joi.object({
    name: Joi.string().min(2).max(100).required().messages({
        'string.base': 'Le nom doit être une chaîne de caractères',
        'string.empty': 'Le nom est obligatoire',
        'string.min': 'Le nom doit contenir au moins 2 caractères',
        'string.max': 'Le nom ne doit pas dépasser 100 caractères',
        'any.required': 'Le nom est obligatoire',
    }),
    email: Joi.string().email().required().messages({
        'string.email': "L'email doit être une adresse valide",
        'any.required': "L'email est obligatoire",
    }),
    password: Joi.string().min(6).required().messages({
        'string.min': 'Le mot de passe doit contenir au moins 6 caractères',
        'any.required': 'Le mot de passe est obligatoire',
    }),
});

export const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
});

export const validateRegister = validateData(registerSchema);
export const validateLogin = validateData(loginSchema);
