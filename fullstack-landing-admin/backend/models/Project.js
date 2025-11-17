const mongoose = require('mongoose');
const s = new mongoose.Schema({
  name:{type:String, required:true},
  description:String,
  imageUrl:String,
  createdAt:{type:Date, default:Date.now}
});
module.exports = mongoose.model('Project', s);
