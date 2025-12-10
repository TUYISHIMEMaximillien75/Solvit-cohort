import path from "path"
import fs from "fs"
export const database =()=>{
    var db;
    const cwd = process.cwd();

    const dbpath = path.join(cwd, "./src/database/db.json");

    if (fs.readFileSync(dbpath)) {
        db = fs.readFileSync(dbpath, "utf-8");
    }else{
        fs.createWriteStream(dbpath);
        db = fs.readFileSync(dbpath, "utf-8");
    }
    return db;
}

export const writeFile = (content: any)=>{
    const cwd = process.cwd();
    const dbpath = path.join(cwd, "./src/database/db.json");

    fs.writeFileSync(dbpath, JSON.stringify(content))
}