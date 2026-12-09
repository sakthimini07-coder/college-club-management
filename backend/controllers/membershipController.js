import Membership from '../models/Membership.js'; import Club from '../models/Club.js';
export async function join(req,res){const club=await Club.findById(req.body.club);if(!club)return res.status(404).json({message:'Club not found'});const exists=await Membership.findOne({user:req.user._id,club:club._id});if(exists)return res.status(409).json({message:'You are already a member'});res.status(201).json(await Membership.create({user:req.user._id,club:club._id}))}
export async function mine(req,res){res.json(await Membership.find({user:req.user._id,status:'active'}).populate('club'))}
export async function leave(req,res){const m=await Membership.findOneAndDelete({_id:req.params.id,user:req.user._id});if(!m)return res.status(404).json({message:'Membership not found'});res.json({message:'Left club'})}
export async function clubMembers(req,res){res.json(await Membership.find({club:req.params.clubId,status:'active'}).populate('user','name email department year'))}
export async function all(req,res){res.json(await Membership.find().populate('user','name email').populate('club','name').sort({createdAt:-1}))}
