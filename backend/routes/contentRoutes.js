const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { protect } = require('../middleware/authMiddleware');

const prisma = new PrismaClient();
const router = express.Router();

// Wout pou ajoute yon MODIL nan yon KOU
// POST /api/content/courses/:courseId/modules
router.post('/courses/:courseId/modules', protect, async (req, res) => {
  try {
    const { title, order } = req.body;
    const courseId = parseInt(req.params.courseId);

    // Verifikasyon pou asire se pwofesè kou a ki ka ajoute modil
    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (course.instructorId !== req.user.id) {
      return res.status(403).json({ message: "Aksè refize: Ou pa pwofesè kou sa a." });
    }

    const newModule = await prisma.module.create({
      data: { title, order, courseId },
    });

    res.status(201).json({ message: 'Modil ajoute avèk siksè!', module: newModule });
  } catch (error) {
    res.status(500).json({ message: "Une erreur est survenue.", error: error.message });
  }
});

// Wout pou ajoute yon LESON nan yon MODIL
// POST /api/content/modules/:moduleId/lessons
router.post('/modules/:moduleId/lessons', protect, async (req, res) => {
  try {
    const { title, content, videoUrl, order } = req.body;
    const moduleId = parseInt(req.params.moduleId);

    // Ou ta ka ajoute yon verifikasyon isit la tou pou sekirite

    const newLesson = await prisma.lesson.create({
      data: { title, content, videoUrl, order, moduleId },
    });

    res.status(201).json({ message: 'Leson ajoute avèk siksè!', lesson: newLesson });
  } catch (error) {
    res.status(500).json({ message: "Une erreur est survenue.", error: error.message });
  }
});

module.exports = router;