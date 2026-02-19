const jwt = require('jsonwebtoken');
const { getUsers } = require('../utils/db');
const SECRET = 'supersecretkey';

function authorize(requiredPermissions = []) {
    return (req, res, next) => {
        const header = req.headers['authorization'];
        if (!header) return res.status(403).json({ error: 'No token' });

        const token = header.split(' ')[1];
        jwt.verify(token, SECRET, (err, decoded) => {
            if (err) return res.status(401).json({ error: 'Invalid token' });
            const users = getUsers();
            req.user = users.find(u => u.id === decoded.id);
            if (!req.user) return res.status(401).json({ error: 'User missing' });

            if (req.user.role === 'superadmin') return next();

            if (requiredPermissions.length > 0) {
                const userPermissions = req.user.permissions || [];
                const userPages = req.user.pages || [];
                const allUserPerms = [...userPermissions, ...userPages];
                
                const hasPermission = requiredPermissions.some(p => allUserPerms.includes(p));
                if (!hasPermission) return res.status(403).json({ error: 'Forbidden' });
            }

            next();
        });
    };
}

module.exports = { authorize, SECRET };
