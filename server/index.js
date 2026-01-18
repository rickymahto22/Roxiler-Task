require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());

// Routes
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const { storeRouter, ownerRouter } = require('./routes/storeRoutes');

app.use('/auth', authRoutes);
app.use('/admin', adminRoutes);
app.use('/stores', storeRouter);
app.use('/owner', ownerRouter);

app.get('/', (req, res) => {
    res.send('Store Rating API is running...');
});

// Database Connection & Server Start
// Sync database (force: false means it won't drop tables every time)
sequelize.sync({ force: false })
    .then(() => {
        console.log('Database connected successfully.');
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Unable to connect to the database:', err);
    });
