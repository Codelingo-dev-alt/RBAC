const express = require('express');
const { authorize } = require('../middleware/auth');
const { getUsers, saveUsers } = require('../utils/db');

const router = express.Router();
router.get('/', authorize(['admin', 'user']), (req, res) => {
    const users = getUsers();
    const safeUsers = users.map(({ password, ...u }) => u);
    res.json(safeUsers);
});

router.put('/:id', authorize(['admin']), (req, res) => {
    const users = getUsers();
    const userId = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex === -1) return res.status(404).json({ error: 'User not found' });

    const { role, permissions, pages } = req.body;
    if (role) users[userIndex].role = role;
    if (permissions) users[userIndex].permissions = permissions;
    if (pages) users[userIndex].pages = pages;

    saveUsers(users);

    const { password, ...updatedUser } = users[userIndex];
    res.json(updatedUser);
});

router.delete('/:id', authorize(['admin']), (req, res) => {
    const users = getUsers();
    const userId = parseInt(req.params.id);
    const newUsers = users.filter(u => u.id !== userId);

    if (users.length === newUsers.length) return res.status(404).json({ error: 'User not found' });

    saveUsers(newUsers);
    res.json({ message: 'User deleted' });
});


module.exports = router;
