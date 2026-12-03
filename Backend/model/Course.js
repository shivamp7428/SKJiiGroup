import mongoose from "mongoose";

const topicSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
});

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
    },
    isPrime: {
      type: Boolean,
      default: false,
    },
    topics: [topicSchema],
  },
  { timestamps: true }
);

export default mongoose.model("Course", courseSchema);
