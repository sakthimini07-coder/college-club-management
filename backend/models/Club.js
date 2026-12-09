import mongoose from 'mongoose';
const schema=new mongoose.Schema({name:{type:String,required:true,trim:true},description:{type:String,required:true},category:{type:String,required:true},coordinator:{type:String,required:true},studentCoordinator:String,image:String},{timestamps:true}); schema.index({name:1,category:1}); export default mongoose.model('Club',schema);
