const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { getUsers, saveUsers } = require('../utils/db');
const { SECRET } = require('../middleware/auth');

const router = express.Router();

router.post('/signup', (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });

    const users = getUsers();
    if (users.find(u => u.email === email)) return res.status(400).json({ error: 'Exists' });

    const newUser = {
        id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name, email,
        password: bcrypt.hashSync(password, 8),
        role: 'user',
        permissions: [],
        pages: ['dashboard_page']
    };

    users.push(newUser);
    saveUsers(users);

    const token = jwt.sign({ id: newUser.id, role: newUser.role }, SECRET, { expiresIn: '1h' });
    const { password: _, ...user } = newUser;
    res.json({ token, user });
});

router.post('/login', (req, res) => {
    const { email, password } = req.body;
    const user = getUsers().find(u => u.email === email);
    if (!user || !bcrypt.compareSync(password, user.password)) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: '1h' });
    const { password: _, ...userData } = user;
    res.json({ token, user: userData });
});

module.exports = router;
