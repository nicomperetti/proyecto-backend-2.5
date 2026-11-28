import Event from '../models/Event.js';
export const createEvent=data=>Event.create(data);
export const findPublished=()=>Event.find({status:'published'}).sort({date:1}).populate('organizer','email role');
export const findById=id=>Event.findById(id);
export const updateById=(id,data)=>Event.findByIdAndUpdate(id,data,{new:true,runValidators:true});
