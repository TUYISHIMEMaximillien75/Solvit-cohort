import express, { Express } from 'express';
import dotenv from "dotenv";
import cors from "cors";
import { router } from './routes/studentrouter';
 
const app: Express = express();
dotenv.config();
app.use(express.json())
app.use(cors());

const port = process.env.PORT || 6000

app.use(router);


app.listen(port, () => {
    console.log("Server is running on port: " + port)
})
