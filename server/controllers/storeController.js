const { Store, Rating, User } = require('../models');
const { Op } = require('sequelize');

exports.listStores = async (req, res) => {
    try {
        const userId = req.userId;
        const { search, sortBy, order } = req.query;

        const where = {};
        if (search) {
            where[Op.or] = [
                { name: { [Op.iLike]: `%${search}%` } },
                { address: { [Op.iLike]: `%${search}%` } },
            ];
        }

        const stores = await Store.findAll({
            where,
            include: [
                {
                    model: Rating,
                    required: false,
                    where: { userId }, // Only fetch the rating for *this* user
                    attributes: ['rating'],
                }
            ],
            order: [[sortBy || 'name', order === 'desc' ? 'DESC' : 'ASC']],
        });

        // Transform result to include userRating properly
        const result = stores.map(store => {
            const userRating = store.Ratings.length > 0 ? store.Ratings[0].rating : null;
            return {
                id: store.id,
                name: store.name,
                address: store.address,
                overallRating: store.rating, // from the cached field
                userRating
            };
        });

        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

exports.rateStore = async (req, res) => {
    try {
        const userId = req.userId;
        const { storeId } = req.params;
        const { rating } = req.body; // 1-5

        if (rating < 1 || rating > 5) {
            return res.status(400).json({ message: 'Rating must be between 1 and 5.' });
        }

        const store = await Store.findByPk(storeId);
        if (!store) {
            return res.status(404).json({ message: 'Store not found.' });
        }

        // Check if rating exists
        let userRating = await Rating.findOne({ where: { userId, storeId } });

        if (userRating) {
            // Update existing
            userRating.rating = rating;
            await userRating.save();
        } else {
            // Create new
            userRating = await Rating.create({ userId, storeId, rating });
        }

        // Recalculate Store Average Rating
        // We can do an AVG query
        const aggregator = await Rating.findAll({
            where: { storeId },
            attributes: [
                [Store.sequelize.fn('AVG', Store.sequelize.col('rating')), 'avgRating'],
                [Store.sequelize.fn('COUNT', Store.sequelize.col('rating')), 'countRating']
            ],
            raw: true,
        });

        const avg = parseFloat(aggregator[0].avgRating || 0).toFixed(2);
        const count = parseInt(aggregator[0].countRating || 0);

        store.rating = avg;
        store.ratingCount = count;
        await store.save();

        res.json({ message: 'Rating submitted successfully.', currentRating: avg });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};
