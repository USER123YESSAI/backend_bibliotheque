import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
import dotenv from 'dotenv';
dotenv.config();

// enregistrer un nouvel utilisateur
export const register = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const existing = await User.findOne({ where: { email } });
        if (existing) {
            return res.status(400).json({ message: 'Cet email est déjà utilisé' });
        }

        const mdpHash = await bcrypt.hash(password, 10);

        const userCreated = await User.create({ name, email, password: mdpHash });

        return res.status(201).json({
            message: 'Utilisateur créé avec succès',
            user: { id: userCreated.id, name: userCreated.name, email: userCreated.email },
        });
    } catch (error) {
        return res.status(500).json({ message: 'Erreur lors de la création', error: error.message });
    }
};

//connecter un utilisateur
export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ where: { email } });

        if (!user) {
            return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.SECRET_KEY,
            { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
        );

        return res.status(200).json({
            message: 'Connexion réussie',
            token,
            user: { id: user.id, name: user.name, email: user.email },
        });
    } catch (error) {
        return res.status(500).json({ message: 'Erreur lors de la connexion', error: error.message });
    }
};

// obtenir le profil de l'utilisateur connecté
export const profile = async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id, {
            attributes: ['id', 'name', 'email'],
        });

        if (!user) {
            return res.status(404).json({ message: 'Utilisateur introuvable' });
        }

        return res.status(200).json(user);
    } catch (error) {
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};
