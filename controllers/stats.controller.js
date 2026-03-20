import { fn, col, literal, Op } from 'sequelize';
import { Book, Member, Borrow, Category } from '../models/index.js';

// permet d'obtenir les statistiques globales sur les livres
export const bookStats = async (req, res) => {
    try {
        const totalBooks = await Book.count();
        const totalAvailable = (await Book.sum('available_quantity')) || 0;
        const totalBorrowed = await Borrow.count({ where: { status: 'borrowed' } });

        const byCategory = await Book.findAll({
            attributes: ['category_id', [fn('COUNT', col('Book.id')), 'count']],
            include: [{ model: Category, as: 'category', attributes: ['name'] }],
            group: ['category_id', 'category.id', 'category.name'],
            raw: false,
        });

        return res.status(200).json({ totalBooks, totalAvailable, totalBorrowed, byCategory });
    } catch (error) {
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

//permet d'obtenir les statistiques globales sur les membres
export const memberStats = async (req, res) => {
    try {
        const totalMembers = await Member.count();
        const activeMembers = await Member.count({ where: { status: 'active' } });
        const inactiveMembers = await Member.count({ where: { status: 'inactive' } });

        return res.status(200).json({ totalMembers, activeMembers, inactiveMembers });
    } catch (error) {
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// permet d'obtenir les statistiques globales sur les emprunts
export const borrowStats = async (req, res) => {
    try {
        const totalBorrows = await Borrow.count();
        const activeBorrows = await Borrow.count({ where: { status: 'borrowed' } });
        const returnedBorrows = await Borrow.count({ where: { status: 'returned' } });

        const today = new Date().toISOString().split('T')[0];
        const overdueBorrows = await Borrow.count({
            where: { status: 'borrowed', due_date: { [Op.lt]: today } },
        });

        const mostBorrowed = await Borrow.findAll({
            attributes: ['book_id', [fn('COUNT', col('Borrow.id')), 'borrow_count']],
            include: [{ model: Book, as: 'book', attributes: ['title', 'author'] }],
            group: ['book_id', 'book.id', 'book.title', 'book.author'],
            order: [[literal('borrow_count'), 'DESC']],
            limit: 5,
            raw: false,
        });

        return res.status(200).json({
            totalBorrows,
            activeBorrows,
            returnedBorrows,
            overdueBorrows,
            mostBorrowed,
        });
    } catch (error) {
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};
