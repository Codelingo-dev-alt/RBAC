const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const profileRoutes = require('./routes/profile');
const rolesRoutes = require('./routes/roles');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.use('/', authRoutes);
app.use('/users', userRoutes);
app.use('/profile', profileRoutes);
app.use('/roles', rolesRoutes);

app.listen(PORT, () => console.log(`RBAC API running at http://localhost:${PORT}`));
