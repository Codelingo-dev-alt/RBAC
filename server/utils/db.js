const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DB_FILE = path.join(__dirname, '../users.json');
const ROLES_FILE = path.join(__dirname, '../roles.json');

const getUsers = () => {
    if (!fs.existsSync(DB_FILE)) return [];
    return JSON.parse(fs.readFileSync(DB_FILE));
};

const saveUsers = (users) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(users, null, 2));
};

const getRoles = () => {
    if (!fs.existsSync(ROLES_FILE)) return [];
    return JSON.parse(fs.readFileSync(ROLES_FILE));
};

const saveRoles = (roles) => {
    fs.writeFileSync(ROLES_FILE, JSON.stringify(roles, null, 2));
};

module.exports = { getUsers, saveUsers, getRoles, saveRoles };
