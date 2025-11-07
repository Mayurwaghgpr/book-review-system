import mongoose from "mongoose";

const reviews = new mongoose.Schema({
  rating: Number,
  comment: String,
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  book: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
});

const Reviews = mongoose.model("Reviews", reviews);
export default Reviews;
