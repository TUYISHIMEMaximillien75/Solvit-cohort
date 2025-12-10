import { Request, Response } from "express"
import { ClientParams } from "../types"
import { StudentInterface } from "../types"
import { AllLogics } from "../services/services"

const allLogics = new AllLogics();

export const getStudent = (req: Request, res: Response)=>{
    try {

        return res.status(200).json({data: allLogics.selectStudent(), message: "Byaje"})
        
    } catch (error) {

        return res.status(500).json({ message: "Internal server error", error })
        
    }
}

export const getStudentById = (req: ClientParams, res: Response) => {
        try {
            
            const { studentId } = req.params;

            return res.status(404).json({data: allLogics.selectStudentById(studentId), message: "User not found"})
        } catch (error) {
            return res.status(500).json({ message: "Internal server error", error })
            
        }
}

export const createStudent = (req: Request, res: Response)=>{
    try {

        // var {name, age} = req.body;

        var name = req.body.name;
        var age = req.body.age;

        if (!name || !age) {
            return res.status(400).json({message: "Fill all fields"})
        }
        
                
        return res.status(201).json({message: "User created", data: allLogics.createStudent(name, age)});
        
    } catch (error) {
        return res.status(500).json({ message: "Internal server error", error })
    }
}