const express = require('express');
const { authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', authorize(['dashboard_page', 'admin_page']), (req, res) => {
    const { password, ...safeUser } = req.user;
    res.json(safeUser);
});

module.exports = router;
