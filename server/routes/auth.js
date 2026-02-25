const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { getUsers, saveUsers, getRoles } = require('../utils/db');
const { SECRET } = require('../middleware/auth');

const router = express.Router();

router.post('/signup', (req, res) => {
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body.password === 'string' ? req.body.password.trim() : '';
    if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });

    const users = getUsers();
    if (users.find(u => String(u.email || '').toLowerCase() === email)) {
        return res.status(400).json({ error: 'Exists' });
    }

    const roles = getRoles();
    const userRole = roles.find(r => r.id === 'user');
    const rolePermissions = Array.isArray(userRole?.permissions) ? userRole.permissions : [];
    const pages = rolePermissions.filter(permission => permission.endsWith('_page'));

    const newUser = {
        id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name, email,
        password: bcrypt.hashSync(password, 8),
        role: 'user',
        permissions: rolePermissions,
        pages: pages.length ? pages : ['dashboard_page']
    };

    users.push(newUser);
    saveUsers(users);

    const token = jwt.sign({ id: newUser.id, role: newUser.role }, SECRET, { expiresIn: '1h' });
    const { password: _, ...user } = newUser;
    res.json({ token, user });
});

router.post('/login', (req, res) => {
    const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    const users = getUsers();
    const userIndex = users.findIndex(u => String(u.email || '').toLowerCase() === email);
    const user = userIndex >= 0 ? users[userIndex] : undefined;
    if (!user || !bcrypt.compareSync(password, user.password)) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Keep user access in sync with the latest role permissions.
    const roleConfig = getRoles().find(r => r.id === user.role);
    const effectivePermissions = Array.isArray(roleConfig?.permissions)
        ? roleConfig.permissions
        : (Array.isArray(user.permissions) ? user.permissions : []);
    const effectivePages = effectivePermissions.filter(permission => permission.endsWith('_page'));

    users[userIndex] = {
        ...user,
        permissions: effectivePermissions,
        pages: effectivePages.length ? effectivePages : ['dashboard_page']
    };
    saveUsers(users);

    const token = jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: '1h' });
    const { password: _, ...userData } = users[userIndex];
    res.json({ token, user: userData });
});

module.exports = router;
