import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
   title : {
    type :String,
    required:true
   }
    ,
   date : {
    type: Date,
    required:true 
   },
   venue : {
    type : String,
    required:true
   }

});

export default mongoose.model("Event",eventSchema);