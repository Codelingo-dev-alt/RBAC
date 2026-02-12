const express = require('express');
const { authorize } = require('../middleware/auth');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const rolesPath = path.join(__dirname, '../roles.json');

const getRoles = () => {
    try {
        const data = fs.readFileSync(rolesPath, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
};

const saveRoles = (roles) => {
    fs.writeFileSync(rolesPath, JSON.stringify(roles, null, 2));
};

router.get('/', authorize(['admin']), (req, res) => {
    const roles = getRoles();
    res.json(roles);
});

router.post('/', authorize(['superadmin']), (req, res) => {
    const roles = getRoles();
    const { name, permissions } = req.body;

    if (!name || !permissions) {
        return res.status(400).json({ error: 'Name and permissions are required' });
    }

    const id = name.toLowerCase().replace(/\s+/g, '_');

    if (roles.find(r => r.id === id)) {
        return res.status(400).json({ error: 'Role already exists' });
    }

    const newRole = {
        id,
        name,
        permissions,
        isSystem: false
    };

    roles.push(newRole);
    saveRoles(roles);

    res.json(newRole);
});

router.put('/:id', authorize(['admin']), (req, res) => {
    const roles = getRoles();
    const roleId = req.params.id;
    const roleIndex = roles.findIndex(r => r.id === roleId);

    if (roleIndex === -1) {
        return res.status(404).json({ error: 'Role not found' });
    }

    if (roles[roleIndex].isSystem) {
        return res.status(403).json({ error: 'Cannot modify system roles' });
    }

    const { name, permissions } = req.body;
    if (name) roles[roleIndex].name = name;
    if (permissions) roles[roleIndex].permissions = permissions;

    saveRoles(roles);
    res.json(roles[roleIndex]);
});

router.delete('/:id', authorize(['admin']), (req, res) => {
    const roles = getRoles();
    const roleId = req.params.id;
    const role = roles.find(r => r.id === roleId);

    if (!role) {
        return res.status(404).json({ error: 'Role not found' });
    }

    if (role.isSystem) {
        return res.status(403).json({ error: 'Cannot delete system roles' });
    }

    const newRoles = roles.filter(r => r.id !== roleId);
    saveRoles(newRoles);

    res.json({ message: 'Role deleted successfully' });
});

module.exports = router;
