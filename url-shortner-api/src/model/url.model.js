import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
  originalUrl: { 
    type: String,
    required: true,
    trim: true
  },
  shortCode: {
    type: String,
    required: true,
    unique: true
  },
  clickCount: {
    type: Number,
    default:0,
    min:0
  },
  expiresAt:{
    type: Date,
  }
}, {timestamps: true});


const Url = mongoose.model("Url", urlSchema);

export default Url;



