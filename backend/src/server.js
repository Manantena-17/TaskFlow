require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./models'); // Importe Sequelize et les relations

const PORT = process.env.PORT || 5000;

// Connexion à la base de données avant de lancer le serveur Express
sequelize.sync({ force: false }) // 'force: false' évite de supprimer et recréer les tables à chaque redémarrage
    .then(() => {
        console.log('✅ Connexion à la base de données MySQL réussie !');
        
        app.listen(PORT, () => {
            console.log(`===================================================`);
            console.log(`🚀 Serveur TaskFlow démarré sur : http://localhost:${PORT}`);
            console.log(`===================================================`);
        });
    })
    .catch((error) => {
        console.error('❌ Impossible de se connecter à la base de données MySQL :', error);
    });