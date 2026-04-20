const Lead = require('../models/Lead.js');

const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const validPhone = v => /^\d{10}$/.test(v);

exports.createLead = async (req,res)=>{
 try{
  const {name,phone,email,platform,message}=req.body;
  if(!name || !validPhone(phone) || !validEmail(email) || !platform)
   return res.status(400).json({error:'Invalid input'});
  const lead = await Lead.create({name,phone,email,platform,message});
  res.status(201).json({success:true,id:lead._id});
 }catch(e){res.status(500).json({error:'Server error'});}
};

exports.getLeads = async (req,res)=>{
 try{
  const filter = req.query.platform ? {platform:req.query.platform} : {};
  const leads = await Lead.find(filter).sort({created_at:-1});
  res.json(leads);
 }catch(e){res.status(500).json({error:'Server error'});}
};

exports.updateStatus = async (req,res)=>{
 try{
  const allowed=['New','Contacted','Converted','Rejected'];
  if(!allowed.includes(req.body.status))
   return res.status(400).json({error:'Invalid status'});
  const lead = await Lead.findByIdAndUpdate(req.params.id,{status:req.body.status});
  if(!lead) return res.status(404).json({error:'Not found'});
  res.json({success:true});
 }catch(e){res.status(500).json({error:'Server error'});}
};

exports.deleteLead = async (req,res)=>{
 try{
  const lead = await Lead.findByIdAndDelete(req.params.id);
  if(!lead) return res.status(404).json({error:'Not found'});
  res.json({success:true});
 }catch(e){res.status(500).json({error:'Server error'});}
};