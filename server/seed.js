require('dotenv').config();
const { sequelize, User } = require('./models');
const bcrypt = require('bcryptjs');

const seed = async () => {
    try {
        await sequelize.sync({ force: false });

        const adminEmail = 'admin@example.com';
        const existingAdmin = await User.findOne({ where: { email: adminEmail } });

        if (!existingAdmin) {
            const hashedPassword = await bcrypt.hash('Admin@123', 10);
            await User.create({
                name: 'System Administrator',
                email: adminEmail,
                password: hashedPassword, // Matches requirement: 8-16, 1 Upper, 1 Special
                address: 'Admin HQ',
                role: 'admin'
            });
            console.log('Admin user created: admin@example.com / Admin@123');
        } else {
            console.log('Admin user already exists.');
        }

        process.exit();
    } catch (error) {
        console.error('Seed error:', error);
        process.exit(1);
    }
};

seed();
