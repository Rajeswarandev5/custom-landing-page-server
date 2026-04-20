const mongoose = require('mongoose');

module.exports = mongoose.model('Lead', new mongoose.Schema({
  name:{type:String,required:true},
  phone:{type:String,required:true},
  email:{type:String,required:true},
  platform:{type:String,required:true},
  message:String,
  status:{type:String,enum:['New','Contacted','Converted','Rejected'],default:'New'},
  created_at:{type:Date,default:Date.now}
}));