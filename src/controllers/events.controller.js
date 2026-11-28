import * as service from '../services/events.service.js';
export async function listPublished(req,res,next){try{return res.json({status:'success',payload:await service.getPublishedEvents()});}catch(e){next(e);}}
export async function createEvent(req,res,next){try{const e=await service.createEvent(req.body,req.user);return res.status(201).json({status:'success',payload:{id:e.id,title:e.title,organizer:e.organizer}});}catch(e){next(e);}}
export async function updateEvent(req,res,next){try{return res.json({status:'success',payload:await service.updateEvent(req.params.id,req.body,req.user)});}catch(e){next(e);}}
export async function cancelEvent(req,res,next){try{return res.json({status:'success',payload:await service.cancelEvent(req.params.id,req.user)});}catch(e){next(e);}}
