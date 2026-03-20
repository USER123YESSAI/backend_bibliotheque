import { Category, Book } from '../models/index.js';

// voir tous les catégories avec le nombre de livres dans chaque catégorie
export const getAll = async (req, res) => {
    try {
        const categories = await Category.findAll({
            include: [{ model: Book, as: 'books', attributes: ['id'] }],
        });

        return res.status(200).json(categories);
    } catch (error) {
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// permet de créer une catégorie
export const create = async (req, res) => {
    const { name, description } = req.body;

    try {
        const existing = await Category.findOne({ where: { name } });
        if (existing) {
            return res.status(400).json({ message: 'Cette catégorie existe déjà' });
        }

        const category = await Category.create({ name, description });

        return res.status(201).json(category);
    } catch (error) {
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// Permet de mettre à jour une catégorie
export const update = async (req, res) => {
    try {
        const category = await Category.findByPk(req.params.id);

        if (!category) {
            return res.status(404).json({ message: 'Catégorie introuvable' });
        }

        await category.update(req.body);

        return res.status(200).json(category);
    } catch (error) {
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// permet de supprimer une catégorie
export const remove = async (req, res) => {
    try {
        const category = await Category.findByPk(req.params.id);

        if (!category) {
            return res.status(404).json({ message: 'Catégorie introuvable' });
        }

        await category.destroy();

        return res.status(200).json({ message: 'Catégorie supprimée' });
    } catch (error) {
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};
