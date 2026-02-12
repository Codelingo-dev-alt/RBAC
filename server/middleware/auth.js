const jwt = require('jsonwebtoken');
const { getUsers } = require('../utils/db');

const SECRET = 'supersecretkey';

function authorize(roles = []) {
    return (req, res, next) => {
        const header = req.headers['authorization'];
        if (!header) return res.status(403).json({ error: 'No token provided' });

        const token = header.split(' ')[1];
        jwt.verify(token, SECRET, (err, decoded) => {
            if (err) return res.status(401).json({ error: 'Invalid token' });

            const users = getUsers();
            req.user = users.find(u => u.id === decoded.id);
            if (!req.user) return res.status(401).json({ error: 'User no longer exists' });

            // Allow superadmin to access everything
            const isSuperAdmin = req.user.role === 'superadmin';
            const hasRequiredRole = roles.length === 0 || roles.includes(decoded.role);

            if (!isSuperAdmin && !hasRequiredRole) {
                return res.status(403).json({ error: 'Forbidden: insufficient role' });
            }

            next();
        });
    };
}

module.exports = { authorize, SECRET };
