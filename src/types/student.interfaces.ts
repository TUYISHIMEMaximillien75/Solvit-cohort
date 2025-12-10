import { Request } from "express"
export interface StudentInterface{
    id: string,
    name: string,
    age: number
}

export interface ClientParams extends Request{
    params:{
        studentId: string;
    }
}