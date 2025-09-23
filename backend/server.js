const express = require('express');
const cors = require('cors'); // <-- AJOUTE LIY SA A
const { PrismaClient } = require('@prisma/client');

const userRoutes = require('./routes/userRoutes');
const courseRoutes = require('./routes/courseRoutes');
const contentRoutes = require('./routes/contentRoutes');

const app = express();
const prisma = new PrismaClient();
const PORT = 5000;

app.use(cors()); // <-- AJOUTE LIY SA A
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Sèvè a mache!');
});

app.use('/api/users', userRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/content', contentRoutes);

app.listen(PORT, () => {
  console.log(`Sèvè a demare sou pò ${PORT}`);
});