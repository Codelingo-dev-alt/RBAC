const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/', require('./routes/auth'));
app.use('/users', require('./routes/users'));
app.use('/profile', require('./routes/profile'));
app.use('/roles', require('./routes/roles'));

app.listen(4000, () => console.log('Running on 4000'));
