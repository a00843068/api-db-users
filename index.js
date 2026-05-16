const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const mainRoutes = require('./routes/mainRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.use('/', mainRoutes);
app.use('/', userRoutes);

app.listen(PORT, () => {
  console.log(`Servidor REST-API corriendo en http://localhost:${PORT}`);
});