import mongoose from "mongoose"


const bookingSchema = new mongoose.Schema({
    user : {
         type: mongoose.Schema.Types.ObjectId,
         ref: "User",
          required: true
    },
    event : {
         type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
            required: true
    },
    seat  : {
        type : Number,
        required : true
    },
    payment : {
        type : Number,
        required : true,
    },
    paymentStatus:{
        type : String,
        enum : ["pending","paid"],
        default: "pending"
    }

});

export default mongoose.model('Booking',bookingSchema);