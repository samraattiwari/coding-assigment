const express = require('express');
const multer = require('multer');
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const Project = require('../models/Project');
const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get('/', async (req, res) => {
  const list = await Project.find().sort({createdAt:-1});
  res.json(list);
});

router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, description } = req.body;
    let imageUrl = '';
    if (req.file) {
      const uploads = path.join(__dirname, '..', 'uploads');
      if (!fs.existsSync(uploads)) fs.mkdirSync(uploads);
      const filename = Date.now() + '-proj.jpg';
      const outPath = path.join(uploads, filename);
      await sharp(req.file.buffer).resize(450,350,{fit:'cover'}).toFile(outPath);
      imageUrl = `/uploads/${filename}`;
    }
    const doc = await Project.create({ name, description, imageUrl });
    res.json(doc);
  } catch (err) {
    console.error(err);
    res.status(500).json({error: err.message});
  }
});

router.delete('/:id', async (req,res)=>{
  const { id } = req.params;
  await Project.findByIdAndDelete(id);
  res.json({ ok:true });
});

module.exports = router;
