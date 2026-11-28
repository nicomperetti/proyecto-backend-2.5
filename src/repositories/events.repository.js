import * as dao from '../dao/events.dao.js';
export const eventRepository={create:dao.createEvent,findPublished:dao.findPublished,findById:dao.findById,update:dao.updateById};
