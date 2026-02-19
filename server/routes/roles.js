const express = require('express');
const { authorize } = require('../middleware/auth');
const { getRoles, saveRoles } = require('../utils/db');

const router = express.Router();

router.get('/', authorize(['management_tab', 'admin_page']), (req, res) => {
    res.json(getRoles());
});

router.post('/', authorize(['management_tab']), (req, res) => {
    const { name, permissions } = req.body;
    if (!name || !permissions) return res.status(400).json({ error: 'Missing fields' });

    const roles = getRoles();
    const id = name.toLowerCase().replace(/\s+/g, '_');
    if (roles.find(r => r.id === id)) return res.status(400).json({ error: 'Role exists' });

    const newRole = { id, name, permissions, isSystem: false };
    roles.push(newRole);
    saveRoles(roles);
    res.json(newRole);
});

router.put('/:id', authorize(['management_tab']), (req, res) => {
    const roles = getRoles();
    const roleId = req.params.id;
    const roleIndex = roles.findIndex(r => r.id === roleId);

    if (roleIndex === -1) return res.status(404).json({ error: 'Not found' });
    const target = roles[roleIndex];

    if ((target.isSystem || ['admin', 'superadmin'].includes(roleId)) && req.user.role !== 'superadmin') {
        return res.status(403).json({ error: 'Restricted' });
    }

    const { name, permissions } = req.body;
    if (name) target.name = name;
    if (permissions) {
        const restricted = ['admin_page', 'management_tab', 'admin_panel_tab'];
        target.permissions = req.user.role === 'admin' ? permissions.filter(p => !restricted.includes(p)) : permissions;
    }

    saveRoles(roles);
    res.json(target);
});

router.delete('/:id', authorize(['management_tab']), (req, res) => {
    const roles = getRoles();
    const role = roles.find(r => r.id === req.params.id);

    if (!role) return res.status(404).json({ error: 'Not found' });
    if (['superadmin', 'admin'].includes(role.id) || (role.isSystem && req.user.role !== 'superadmin')) {
        return res.status(403).json({ error: 'Restricted' });
    }

    const newRoles = roles.filter(r => r.id !== req.params.id);
    saveRoles(newRoles);
    res.json({ message: 'Deleted' });
});

module.exports = router;
