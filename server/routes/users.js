const express = require('express');
const { authorize } = require('../middleware/auth');
const { getUsers, saveUsers, getRoles } = require('../utils/db');
const bcrypt = require('bcryptjs');

const router = express.Router();

router.get('/', authorize(['admin_panel_tab', 'dashboard_page']), (req, res) => {
    const users = getUsers();
    let filtered = users.filter(u => u.id !== req.user.id);

    if (req.user.role === 'superadmin') {
        // Superadmin sees everyone except themselves (already filtered)
    } else if (req.user.role === 'admin') {
        filtered = filtered.filter(u => u.role !== 'superadmin');
    } else {
        // Other roles might only see themselves if they don't have admin_panel_tab
        // But we already filtered self out. 
        // If they only have dashboard_page, maybe they see nothing or only others?
        // Usually dashboard shows others. Let's allow seeing others if they have permission.
        if (!req.user.permissions.includes('admin_panel_tab')) {
             filtered = []; // Or some other logic. Requirement 3 says Superadmin seen in any table.
        }
    }

    res.json(filtered.map(({ password, ...u }) => u));
});

router.post('/', authorize(['admin_panel_tab']), (req, res) => {
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body.password === 'string' ? req.body.password.trim() : '';
    const role = typeof req.body.role === 'string' ? req.body.role : undefined;
    const permissions = Array.isArray(req.body.permissions) ? req.body.permissions : undefined;
    const pages = Array.isArray(req.body.pages) ? req.body.pages : undefined;
    if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });
    
    const users = getUsers();
    if (users.find(u => String(u.email || '').toLowerCase() === email)) {
        return res.status(400).json({ error: 'Exists' });
    }

    const roleId = role || 'user';
    const roleConfig = getRoles().find(r => r.id === roleId);
    if (!roleConfig) return res.status(400).json({ error: 'Invalid role' });

    if (req.user.role !== 'superadmin' && (roleId === 'admin' || roleId === 'superadmin')) {
        return res.status(403).json({ error: 'Restricted' });
    }

    const rolePermissions = Array.isArray(roleConfig.permissions) ? roleConfig.permissions : [];
    const derivedPages = rolePermissions.filter(permission => permission.endsWith('_page'));

    const newUser = {
        id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name, email,
        password: bcrypt.hashSync(password, 8),
        role: roleId,
        permissions: permissions || rolePermissions,
        pages: pages || (derivedPages.length ? derivedPages : ['dashboard_page'])
    };
    users.push(newUser);
    saveUsers(users);
    const { password: _, ...userData } = newUser;
    res.json(userData);
});

router.put('/:id', authorize(['admin_panel_tab']), (req, res) => {
    const users = getUsers();
    const userId = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === userId);
    if (index === -1) return res.status(404).json({ error: 'Not found' });

    const target = users[index];
    if (req.user.role !== 'superadmin' && (target.role === 'admin' || target.role === 'superadmin')) {
        return res.status(403).json({ error: 'Restricted' });
    }

    const name = typeof req.body.name === 'string' ? req.body.name.trim() : undefined;
    const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : undefined;
    const role = typeof req.body.role === 'string' ? req.body.role : undefined;
    const permissions = Array.isArray(req.body.permissions) ? req.body.permissions : undefined;
    const pages = Array.isArray(req.body.pages) ? req.body.pages : undefined;
    if (email && users.find(u => String(u.email || '').toLowerCase() === email && u.id !== userId)) {
        return res.status(400).json({ error: 'Email in use' });
    }

    if (req.user.role !== 'superadmin' && (role === 'admin' || role === 'superadmin')) {
        return res.status(403).json({ error: 'Restricted' });
    }

    Object.assign(users[index], {
        name: name || target.name,
        email: email || target.email,
        role: role || target.role,
        permissions: permissions || target.permissions,
        pages: pages || target.pages
    });
    saveUsers(users);
    const { password, ...updated } = users[index];
    res.json(updated);
});

router.delete('/:id', authorize(['admin_panel_tab']), (req, res) => {
    const users = getUsers();
    const userId = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === userId);
    if (index === -1) return res.status(404).json({ error: 'Not found' });

    if (req.user.role !== 'superadmin' && (users[index].role === 'admin' || users[index].role === 'superadmin')) {
        return res.status(403).json({ error: 'Restricted' });
    }

    saveUsers(users.filter(u => u.id !== userId));
    res.json({ message: 'Deleted' });
});

module.exports = router;
