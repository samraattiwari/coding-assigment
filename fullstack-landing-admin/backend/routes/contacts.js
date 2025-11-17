const express = require('express');
const Contact = require('../models/Contact');
const router = express.Router();

router.post('/', async (req,res)=>{
  const { fullName, email, mobile, city } = req.body;
  const doc = await Contact.create({ fullName, email, mobile, city });
  res.json(doc);
});

router.get('/', async (req,res)=>{
  const list = await Contact.find().sort({createdAt:-1});
  res.json(list);
});

module.exports = router;
