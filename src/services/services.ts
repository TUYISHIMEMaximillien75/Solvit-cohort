import { db } from "../database/database";
import { StudentInterface } from "../types";
import { writeFile } from "../database";
import { database } from "../database";

export class AllLogics {

    selectStudent = () => {
        try {

            const studentTable = JSON.parse(database());
            const students = studentTable["students"] as StudentInterface[];
            return students;
            

            // return ;

        } catch (error) {
            console.log("Internal server error")

        }
    }


    selectStudentById = (studentId:string) =>{
        // const { studentId } = req.params;
    
            for(var i:number = 0; i < db.length; i++){
                if(db[i].id === (studentId).toString()){
                    
                    return db[i];

                    // return res.status(200).json({message: "user found is ", });
                }
            }
    }

    createStudent = (name: string, age: number) =>{
        const newStudent:StudentInterface = {
            id: (db.length + 1).toString(),
            name,
            age
        };

        // db.push(newStudent);
        writeFile(db);
        return newStudent;
        // return ""
    }
}
