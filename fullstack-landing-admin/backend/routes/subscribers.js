const express = require('express');
const Subscriber = require('../models/Subscriber');
const router = express.Router();

router.post('/', async (req,res)=>{
  const { email } = req.body;
  try {
    const doc = await Subscriber.create({ email });
    res.json(doc);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', async (req,res)=>{
  const list = await Subscriber.find().sort({subscribedAt:-1});
  res.json(list);
});

module.exports = router;
