const sequelize = require('../config/database');
const User = require('./User');
const Store = require('./Store');
const Rating = require('./Rating');

// Define Associations
// One user can have many ratings
User.hasMany(Rating, { foreignKey: 'userId' });
Rating.belongsTo(User, { foreignKey: 'userId' });

// One store can have many ratings
Store.hasMany(Rating, { foreignKey: 'storeId' });
Rating.belongsTo(Store, { foreignKey: 'storeId' });

// Store Owner One-to-One with User (assuming Store Owner is a user who owns a store? 
// Or maybe a user can own multiple stores? The requirement says "Store Owner" is a role. 
// "If the user is a Store Owner, their Rating should also be displayed." -> This implies Store Owner receives ratings? 
// No, wait. "View a list of users who have submitted ratings for their store." -> Implies owner has *a* store.
// Let's assume for simplicity a Store Owner owns one store, or we link Store to User via ownerId.

Store.belongsTo(User, { as: 'owner', foreignKey: 'ownerId' });
User.hasOne(Store, { foreignKey: 'ownerId' });

module.exports = {
    sequelize,
    User,
    Store,
    Rating,
};
