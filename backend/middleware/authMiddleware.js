const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const protect = async (req, res, next) => {
  let token;

  // 1. Gadyen an ap chèche "paspò" a (token) nan tèt demann lan
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // 2. Li pran paspò a sèlman, li retire mo "Bearer" la
      token = req.headers.authorization.split(' ')[1];

      // 3. Li verifye si paspò a bon epi si l pa ekspire
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 4. Li chèche itilizatè ki gen paspò sa a nan baz done a
      req.user = await prisma.user.findUnique({
        where: { id: decoded.id },
        select: { id: true, name: true, email: true } // Nou pa vle retounen modpas la
      });
      
      // 5. Si tout bagay oke, li kite moun nan pase
      next();
    } catch (error) {
      res.status(401).json({ message: 'Aksè refize, token an pa valid.' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Aksè refize, pa gen token.' });
  }
};

module.exports = { protect };