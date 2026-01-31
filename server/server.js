const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 4000;
const SECRET = 'supersecretkey';
const DB_FILE = path.join(__dirname, 'users.json');

app.use(cors());
app.use(express.json());


const getUsers = () => {
  if (!fs.existsSync(DB_FILE)) {
    const defaultUsers = [
      {
        id: 1,
        name: 'Admin',
        email: 'admin@gmail.com',
        password: bcrypt.hashSync('admin123', 8),
        role: 'admin',
        permissions: ['admin_panel', 'dashboard', 'user_profile', 'analytics', 'reports']
      },
      {
        id: 2,
        name: 'Bob',
        email: 'bob@example.com',
        password: bcrypt.hashSync('user123', 8),
        role: 'user',
        permissions: ['dashboard', 'user_profile']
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

app.post('/signup', (req, res) => {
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
    role: 'user',
    permissions: ['dashboard', 'user_profile']
  };

  users.push(newUser);
  saveUsers(users);

  const token = jwt.sign({ id: newUser.id, role: newUser.role }, SECRET, { expiresIn: '1h' });
  const { password: _, ...userWithoutPass } = newUser;
  res.json({ token, user: userWithoutPass });
});

app.post('/login', (req, res) => {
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

function authorize(roles = []) {
  return (req, res, next) => {
    const header = req.headers['authorization'];
    if (!header) return res.status(403).json({ error: 'No token provided' });

    const token = header.split(' ')[1];
    jwt.verify(token, SECRET, (err, decoded) => {
      if (err) return res.status(401).json({ error: 'Invalid token' });
      if (roles.length && !roles.includes(decoded.role)) return res.status(403).json({ error: 'Forbidden: insufficient role' });

      const users = getUsers();
      req.user = users.find(u => u.id === decoded.id);
      if (!req.user) return res.status(401).json({ error: 'User no longer exists' });

      next();
    });
  };
}

app.get('/users', authorize(['admin']), (req, res) => {
  const users = getUsers();
  const safeUsers = users.map(({ password, ...u }) => u);
  res.json(safeUsers);
});

app.put('/users/:id', authorize(['admin']), (req, res) => {
  const users = getUsers();
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) return res.status(404).json({ error: 'User not found' });

  const { role, permissions } = req.body;
  if (role) users[userIndex].role = role;
  if (permissions) users[userIndex].permissions = permissions;

  saveUsers(users);

  const { password, ...updatedUser } = users[userIndex];
  res.json(updatedUser);
});

app.get('/profile', authorize(['admin', 'user']), (req, res) => {
  const { password, ...safeUser } = req.user;
  res.json(safeUser);
});

app.listen(PORT, () => console.log(`RBAC Fake API running at http://localhost:${PORT}`));
