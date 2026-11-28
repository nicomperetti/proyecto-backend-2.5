import { eventRepository } from '../repositories/events.repository.js';
import { AppError } from '../utils/app-error.js';

export const getPublishedEvents=()=>eventRepository.findPublished();
export async function createEvent(body,user){
  if(!body.title||!body.date||!body.location)throw new AppError(400,'title, date y location son obligatorios');
  return eventRepository.create({title:body.title,description:body.description||'',date:body.date,location:body.location,status:'published',organizer:user.id});
}
export async function updateEvent(id,body,user){
  const event=await eventRepository.findById(id);if(!event)throw new AppError(404,'Evento no encontrado');
  if(user.role!=='admin' && String(event.organizer)!==String(user.id))throw new AppError(403,'No tenés permisos para modificar este evento');
  return eventRepository.update(id,{title:body.title,description:body.description,date:body.date,location:body.location,status:body.status});
}
export async function cancelEvent(id,user){return updateEvent(id,{status:'cancelled'},user);}
