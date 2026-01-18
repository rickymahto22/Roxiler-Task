const { Store, Rating, User } = require('../models');

exports.getDashboard = async (req, res) => {
    try {
        const userId = req.userId;

        // Find store owned by user
        const store = await Store.findOne({
            where: { ownerId: userId },
            attributes: ['id', 'name', 'rating', 'ratingCount']
        });

        if (!store) {
            // It's possible a Store Owner hasn't been assigned a store yet.
            return res.json({
                message: 'No store assigned to this owner.',
                store: null,
                users: []
            });
        }

        // List users who rated this store
        const ratings = await Rating.findAll({
            where: { storeId: store.id },
            include: [
                {
                    model: User,
                    attributes: ['name', 'email']
                }
            ],
            order: [['createdAt', 'DESC']]
        });

        // Format for dashboard
        const userList = ratings.map(r => ({
            name: r.User.name,
            email: r.User.email,
            rating: r.rating,
            date: r.createdAt
        }));

        res.json({
            storeName: store.name,
            averageRating: store.rating,
            users: userList
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};
