import Course from "../model/Course.js";
import  { isValidObjectId } from "mongoose";

export const createCourse = async (req, res) => {
  try {
    const { title, isPrime } = req.body;
    if (!title) {
      return res.status(400).json({ message: "Course title required" });
    }

    const exists = await Course.findOne({ title });
    if (exists) {
      return res.status(400).json({ message: "Course already exists" });
    }

    const course = await Course.create({ title, isPrime });

    res.status(201).json({
      message: "Course created",
      course,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const addTopic = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "All fields required" });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    course.topics.push({ title, description });
    await course.save();

    res.json({
      message: "Topic added successfully",
      course,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


export const getCourse = async(req ,res)=>{
 try {
    const {courseId} = req.params;
    if(!isValidObjectId(courseId)){
      return res.send({message:"Invalid Id"});
    }

    const course = await Course.findById(courseId)
    if(!course){
      return res.send({message:"Course Not found"});
    }
    return res.send({course});
 } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error", error: error.message })
 }
}
