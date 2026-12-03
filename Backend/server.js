import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import connectDB from './config/db.js';
import dotenv from "dotenv";
import router from './route/User.js'
import adminRouter from './route/AdminAuth.js'
import adminCourse from './route/adminCourseRoutes.js'
dotenv.config();
connectDB();
const app = express()

const allowedOrigins = [
  "http://localhost:5173",
  "https://skjiigroup.com",
  "https://www.skjiigroup.com",
  "https://sk-jii-group-43yl.vercel.app",
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
)
app.use(express.json());
app.use(morgan("combined"))
app.use("/api/v1" , router)
app.use("/api/v1/admin",adminRouter)
app.use("/api/v1/course",adminCourse)
const PORT =  process.env.PORT || 5000;

app.listen(PORT , ()=>{
    console.log("Server Running on port ", PORT)
})
