const { FavoriteModel, MonumentModel, UserModel } = require('../db/sequelize');
const { handleError } = require('../../helper');
const auth = require('../auth/auth');

module.exports = (app) => {
    // Ajouter un favori
    app.post('/api/favorites/:monumentId', auth, async (req, res) => {
        const userId = req.user.userId || req.user.id; // Support des deux formats
        if (!userId) {
            return res.status(401).json({ message: "Utilisateur non identifié", data: null });
        }

        const monumentId = parseInt(req.params.monumentId);
        if (!monumentId) {
            return res.status(400).json({ message: "ID du monument invalide", data: null });
        }

        try {
            // Vérifie si le monument existe
            const monument = await MonumentModel.findByPk(monumentId);
            if (!monument) {
                return res.status(404).json({ message: "Monument non trouvé", data: null });
            }

            // Vérifie si déjà favori
            const existing = await FavoriteModel.findOne({
                where: { userId, monumentId }
            });

            if (existing) {
                return res.status(400).json({
                    message: "Ce monument est déjà dans vos favoris",
                    data: null
                });
            }

            const favorite = await FavoriteModel.create({ userId, monumentId });
            const message = "Le monument a été ajouté à vos favoris";
            res.status(201).json({ message, data: favorite });

        } catch (error) {
            return handleError(res, error, "Impossible d'ajouter ce monument aux favoris");
        }
    });

    // Supprimer un favori
    app.delete('/api/favorites/:monumentId', auth, async (req, res) => {
        const userId = req.user.id;
        const monumentId = parseInt(req.params.monumentId);

        try {
            const favorite = await FavoriteModel.findOne({
                where: { userId, monumentId }
            });

            if (!favorite) {
                return res.status(404).json({
                    message: "Ce monument n'est pas dans vos favoris",
                    data: null
                });
            }

            await favorite.destroy();
            const message = "Le monument a été retiré de vos favoris";
            res.json({ message, data: null });

        } catch (error) {
            return handleError(res, error, "Impossible de supprimer ce monument des favoris");
        }
    });

    // Liste des favoris
    app.get('/api/favorites', auth, async (req, res) => {
        const userId = req.user.id;

        try {
            // On utilise le modèle User pour récupérer les favoris via l'association
            const user = await UserModel.findByPk(userId, {
                include: [{
                    model: MonumentModel,
                    as: 'favorites',
                    through: { attributes: [] }, // Ne pas inclure les attributs de la table de jointure
                    attributes: ['id', 'title', 'country', 'city', 'picture', 'description']
                }]
            });

            const message = "La liste des favoris a été récupérée";
            res.json({
                message,
                data: user ? user.favorites : []
            });

        } catch (error) {
            return handleError(res, error, "Impossible de récupérer la liste des favoris");
        }
    });
};
