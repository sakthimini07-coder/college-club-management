import mongoose from 'mongoose';
const schema=new mongoose.Schema({name:{type:String,required:true,trim:true},email:{type:String,required:true,unique:true,lowercase:true,trim:true},password:{type:String,required:true},phone:String,department:String,year:String,role:{type:String,enum:['student','admin'],default:'student'},blocked:{type:Boolean,default:false}},{timestamps:true});
schema.index({name:'text',email:'text'}); export default mongoose.model('User',schema);
