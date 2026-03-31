import app from './app.js';
import dotenv from 'dotenv';
import { sequelize, User } from './models/index.js';
import bcrypt from 'bcrypt';

dotenv.config();

sequelize
    .sync({ alter: true  })
    .then(async () => {
        console.log('✅ Base de données synchronisée');

        // Créer l'admin par défaut 
        const existing = await User.findOne();
        if (!existing) {
            const mdpHash = await bcrypt.hash('admin123', 10);
            await User.create({
                name: 'Administrateur',
                email: 'admin@bibliotheque.com',
                password: mdpHash,
            });
            console.log('✅ Compte admin créé : admin@bibliotheque.com / admin123');
        }

        const port = process.env.PORT || 5000;

        app.listen(port, () => {
            console.log(`🚀 Serveur démarré sur http://localhost:${port}`);
        });
    })
    .catch((err) => {
        console.error('❌ Erreur de connexion à la base de données :', err.message);
        process.exit(1);
    });
