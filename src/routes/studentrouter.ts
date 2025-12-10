import express, {Router, Request, Response} from "express"
import { getStudent } from "../controllers/studentController";
import { getStudentById } from "../controllers/studentController";
import { createStudent } from "../controllers/studentController";
const router: Router = express().router;

router.get("/student", getStudent);

router.get("/student/:studentId", getStudentById);

router.post("/student", createStudent)

export {router}