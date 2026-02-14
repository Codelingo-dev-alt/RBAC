const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DB_FILE = path.join(__dirname, '../users.json');

const getUsers = () => {
    if (!fs.existsSync(DB_FILE)) {
        const defaultUsers = [
            {
                id: 1,
                name: 'Super Admin',
                email: 'superadmin@gmail.com',
                password: bcrypt.hashSync('superadmin123', 8),
                role: 'superadmin',
                permissions: ['admin_panel_tab', 'management_tab', 'reports_tab'],
                pages: ['admin_page', 'dashboard_page']
            },
            {
                id: 2,
                name: 'Admin',
                email: 'admin@gmail.com',
                password: bcrypt.hashSync('admin123', 8),
                role: 'admin',
                permissions: ['admin_panel_tab', 'management_tab', 'reports_tab'],
                pages: ['admin_page', 'dashboard_page']
            },
            {
                id: 3,
                name: 'User',
                email: 'user@gmail.com',
                password: bcrypt.hashSync('user123', 8),
                role: 'user',
                permissions: [],
                pages: ['dashboard_page']
            }
        ];
        fs.writeFileSync(DB_FILE, JSON.stringify(defaultUsers, null, 2));
        return defaultUsers;
    }
    return JSON.parse(fs.readFileSync(DB_FILE));
};

const saveUsers = (users) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(users, null, 2));
};

module.exports = { getUsers, saveUsers };
