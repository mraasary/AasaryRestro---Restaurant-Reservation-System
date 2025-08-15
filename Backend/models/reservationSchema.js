import mongoose from "mongoose";
import validator from "validator";

const reservationSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        minLength: [3, "First name must be at least 3 characters long"],
        maxLength: [50, "First name cannot exceed 50 characters"],
    },
    lastName: {
        type: String,
        required: true,
        minLength: [3, "Last name must be at least 3 characters long"],
        maxLength: [50, "Last name cannot exceed 50 characters"],
    },
    email: {
        type: String,
        required: true,
        validate: [validator.isEmail, "Please enter a valid email address"],
    },
    phone: {
        type: String,
        required: true,
        minLength: [10, "Phone number must be at least 10 digits long"],
        maxLength: [10, "Phone number must be at least 10 digits long"],
    },
    time: {
        type: String,
        
    },
    date: {
        type: Date,
      
    },
});

export const Reservation = mongoose.model("Reservation", reservationSchema);
