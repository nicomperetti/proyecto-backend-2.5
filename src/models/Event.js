import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title:{type:String,required:true,trim:true},
  description:{type:String,default:'',trim:true},
  date:{type:Date,required:true},
  location:{type:String,required:true,trim:true},
  status:{type:String,enum:['published','cancelled'],default:'published'},
  organizer:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true}
},{timestamps:true});

export default mongoose.model('Event',eventSchema);
