import express, { Express, Request, Response } from 'express';
import { StudentInterface } from './types';
import { db } from './database';
import dotenv from "dotenv";
import cors from "cors";
 
const app: Express = express();
dotenv.config();
app.use(express.json())
app.use(cors());

const port = process.env.PORT || 6000

interface ClientParams extends Request{
    params: {
        studentId: string;
    }
}

app.get("/student", (req: Request, res: Response) => {
    try {

        return res.status(200).json({db, message: "Byaje"})
        
    } catch (error) {
        return res.status(500).json({ message: "Internal server error", error })
        
    }
    
})

app.post("/student", (req: Request, res: Response) => {
    try {

        // var {name, age} = req.body;

        var name = req.body.name;
        var age = req.body.age;

        if (!name || !age) {
            return res.status(400).json({message: "Fill all fields"})
        }
        
        const newStudent:StudentInterface = {
            id: (db.length + 1).toString(),
            name,
            age
        };

        db.push(newStudent);
        return res.status(201).json({message: "User created", newStudent});
        
    } catch (error) {
        return res.status(500).json({ message: "Internal server error", error })
    }
})


app.get("/student/:studentId", (req:ClientParams, res: Response)=>{
    try {
        const { studentId } = req.params;

        for(var i:number = 0; i < db.length; i++){
            if(db[i].id === studentId){
                return res.status(200).json({message: "user found is ", student: db[i]});
            }
        }
        return res.status(404).json({message: "User not found"})
    } catch (error) {
        return res.status(500).json({ message: "Internal server error", error })
        
    }
})

app.listen(port, () => {
    console.log("Server is running on port: " + port)
})
