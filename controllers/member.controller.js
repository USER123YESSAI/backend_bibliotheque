import { Op } from 'sequelize';
import { Member } from '../models/index.js';

// voir tous les membres avec pagination, recherche et filtre par statut
export const getAll = async (req, res) => {
    const { search, status, page = 1, limit = 10 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    try {
        const where = {};

        if (search) {
            where[Op.or] = [
                { first_name: { [Op.like]: `%${search}%` } },
                { last_name: { [Op.like]: `%${search}%` } },
                { email: { [Op.like]: `%${search}%` } },
            ];
        }

        if (status) where.status = status;

        const { count, rows } = await Member.findAndCountAll({
            where,
            limit: parseInt(limit),
            offset,
            order: [['id', 'DESC']],
        });

        return res.status(200).json({
            total: count,
            page: parseInt(page),
            totalPages: Math.ceil(count / parseInt(limit)),
            members: rows,
        });
    } catch (error) {
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// Permet de créer un membre
export const create = async (req, res) => {
    try {
        const member = await Member.create(req.body);
        return res.status(201).json(member);
    } catch (error) {
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// Permet de mettre à jour un membre
export const update = async (req, res) => {
    try {
        const member = await Member.findByPk(req.params.id);

        if (!member) {
            return res.status(404).json({ message: 'Membre introuvable' });
        }

        await member.update(req.body);

        return res.status(200).json(member);
    } catch (error) {
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// Permet de supprimer un membre
export const remove = async (req, res) => {
    try {
        const member = await Member.findByPk(req.params.id);

        if (!member) {
            return res.status(404).json({ message: 'Membre introuvable' });
        }

        await member.destroy();

        return res.status(200).json({ message: 'Membre supprimé' });
    } catch (error) {
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};
