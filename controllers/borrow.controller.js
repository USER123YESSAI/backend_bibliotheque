import { Borrow, Member, Book } from '../models/index.js';

// voir tous les emprunts avec pagination et filtre par statut
export const getAll = async (req, res) => {
    const { status, page = 1, limit = 10 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    try {
        const where = {};
        if (status) where.status = status;

        const { count, rows } = await Borrow.findAndCountAll({
            where,
            include: [
                { model: Member, as: 'member', attributes: ['id', 'first_name', 'last_name'] },
                { model: Book, as: 'book', attributes: ['id', 'title', 'author'] },
            ],
            limit: parseInt(limit),
            offset,
            order: [['id', 'DESC']],
        });

        return res.status(200).json({
            total: count,
            page: parseInt(page),
            totalPages: Math.ceil(count / parseInt(limit)),
            borrows: rows,
        });
    } catch (error) {
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// permet de créer un emprunt
export const create = async (req, res) => {
    const { member_id, book_id, due_date } = req.body;

    try {
        // Vérifier le membre
        const member = await Member.findByPk(member_id);
        if (!member) {
            return res.status(404).json({ message: 'Membre introuvable' });
        }
        if (member.status !== 'active') {
            return res.status(400).json({ message: 'Ce membre est inactif et ne peut pas emprunter' });
        }

        // Vérifier le livre
        const book = await Book.findByPk(book_id);
        if (!book) {
            return res.status(404).json({ message: 'Livre introuvable' });
        }
        if (book.available_quantity < 1) {
            return res.status(400).json({ message: 'Aucun exemplaire disponible pour ce livre' });
        }

        // Créer l'emprunt
        const borrow = await Borrow.create({
            member_id,
            book_id,
            due_date,
            borrow_date: new Date().toISOString().split('T')[0],
            status: 'borrowed',
        });

        // Décrémenter la quantité disponible
        await book.update({ available_quantity: book.available_quantity - 1 });

        const result = await Borrow.findByPk(borrow.id, {
            include: [
                { model: Member, as: 'member', attributes: ['id', 'first_name', 'last_name'] },
                { model: Book, as: 'book', attributes: ['id', 'title', 'author'] },
            ],
        });

        return res.status(201).json(result);
    } catch (error) {
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// permet de retourner un livre
export const returnBook = async (req, res) => {
    try {
        const borrow = await Borrow.findByPk(req.params.id, {
            include: [
                { model: Member, as: 'member', attributes: ['id', 'first_name', 'last_name'] },
                { model: Book, as: 'book', attributes: ['id', 'title', 'author'] },
            ],
        });

        if (!borrow) {
            return res.status(404).json({ message: 'Emprunt introuvable' });
        }

        if (borrow.status === 'returned') {
            return res.status(400).json({ message: 'Ce livre a déjà été retourné' });
        }

        const today = new Date().toISOString().split('T')[0];
        await borrow.update({ status: 'returned', return_date: today });

        // Incrémenter la quantité disponible
        const book = await Book.findByPk(borrow.book_id);
        await book.update({ available_quantity: book.available_quantity + 1 });

        return res.status(200).json({
            message: 'Livre retourné avec succès',
            borrow,
        });
    } catch (error) {
        return res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};
