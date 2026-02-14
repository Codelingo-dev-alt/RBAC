const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { getUsers, saveUsers } = require('../utils/db');
const { SECRET } = require('../middleware/auth');

const router = express.Router();

router.post('/signup', (req, res) => {
    const users = getUsers();
    const { name, email, password } = req.body;

    if (!name || !email || !password) return res.status(400).json({ error: 'All fields are required' });

    const existingUser = users.find(u => u.email === email);
    if (existingUser) return res.status(400).json({ error: 'User already exists' });

    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name,
        email,
        password: bcrypt.hashSync(password, 8),
        role: 'user',
        permissions: [],
        pages: ['dashboard_page']
    };

    users.push(newUser);
    saveUsers(users);

    const token = jwt.sign({ id: newUser.id, role: newUser.role }, SECRET, { expiresIn: '1h' });
    const { password: _, ...userWithoutPass } = newUser;
    res.json({ token, user: userWithoutPass });
});

router.post('/login', (req, res) => {
    const users = getUsers();
    const { email, password } = req.body;

    const user = users.find(u => u.email === email);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) return res.status(401).json({ error: 'Invalid password' });

    const token = jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: '1h' });
    const { password: _, ...userWithoutPass } = user;
    res.json({ token, user: userWithoutPass });
});

module.exports = router;
