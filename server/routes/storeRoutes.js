const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const ownerController = require('../controllers/ownerController'); // We can split if we want, but "Store Owner Routes" vs "User Store Routes"
// Let's keep them separate based on URL path or functionality. 

// User Routes for Stores
// Requirement: "Normal users... Can view list... Can search... Submit ratings"
const { verifyToken, isStoreOwner } = require('../middleware/authMiddleware');

const storeRouter = express.Router();
storeRouter.get('/', verifyToken, storeController.listStores);
// Requirement says "Can search for stores by Name and Address". listStores handles search query.
storeRouter.post('/:storeId/rate', verifyToken, storeController.rateStore);

const ownerRouter = express.Router();
ownerRouter.use(verifyToken, isStoreOwner);
ownerRouter.get('/dashboard', ownerController.getDashboard);

module.exports = { storeRouter, ownerRouter };
