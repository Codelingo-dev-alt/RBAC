const express = require('express');
const { authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', authorize(['admin', 'user']), (req, res) => {
    const { password, ...safeUser } = req.user;
    res.json(safeUser);
});

module.exports = router;
