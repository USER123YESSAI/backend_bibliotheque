import { Op } from 'sequelize';
import { Book, Category } from '../models/index.js';
import { existsSync, unlinkSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

//voir tous les livres avec pagination, recherche et filtre par catégorie
export const getAll = async (req, res) => {
    const { search, category_id, page = 1, limit = 10 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    try {
        const where = {};

        if (search) {
            where[Op.or] = [
                { title: { [Op.like]: `%${search}%` } },
                { author: { [Op.like]: `%${search}%` } },
            ];
        }

        if (category_id) {
            where.category_id = parseInt(category_id);
        }
// Récupérer les livres avec les catégories associées
        const { count, rows } = await Book.findAndCountAll({
            where,
            include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
            limit: parseInt(limit),
            offset,
            order: [['createdAt', 'DESC']],
        });

        return res.status(200).json({
            total: count,
            page: parseInt(page),
            totalPages: Math.ceil(count / parseInt(limit)),
            books: rows,
        });
    } catch (error) {
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// permet de créer un livre 
export const create = async (req, res) => {
    try {
        const data = { ...req.body };

        if (req.file) data.cover_image = req.file.filename;
        if (!data.available_quantity) data.available_quantity = data.quantity;

        const book = await Book.create(data);

        const result = await Book.findByPk(book.id, {
            include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
        });

        return res.status(201).json(result);
    } catch (error) {
        if (req.file) unlinkSync(req.file.path);
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// permet de mettre à jour un livre
export const update = async (req, res) => {
    try {
        const book = await Book.findByPk(req.params.id);

        if (!book) {
            if (req.file) unlinkSync(req.file.path);
            return res.status(404).json({ message: 'Livre introuvable' });
        }

        const data = { ...req.body };

        if (req.file) {
            // Supprimer l'ancienne image si elle existe
            if (book.cover_image) {
                const oldPath = join(__dirname, '..', 'uploads', book.cover_image);
                if (existsSync(oldPath)) unlinkSync(oldPath);
            }
            data.cover_image = req.file.filename;
        }

        await book.update(data);

        const result = await Book.findByPk(book.id, {
            include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
        });

        return res.status(200).json(result);
    } catch (error) {
        if (req.file) unlinkSync(req.file.path);
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// permet de supprimer un livre
export const remove = async (req, res) => {
    try {
        const book = await Book.findByPk(req.params.id);

        if (!book) {
            return res.status(404).json({ message: 'Livre introuvable' });
        }

        if (book.cover_image) {
            const imgPath = join(__dirname, '..', 'uploads', book.cover_image);
            if (existsSync(imgPath)) unlinkSync(imgPath);
        }

        await book.destroy();

        return res.status(200).json({ message: 'Livre supprimé' });
    } catch (error) {
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};
