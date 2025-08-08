import express from 'express';
import logger from "./logger.js";
import morgan from "morgan";

const morganFormat = ":method :url :status :response-time ms";

const port= process.env.PORT || 4000
const app = express();


app.use(
  morgan(morganFormat, {
    stream: {
      write: (message) => {
        const logObject = {
          method: message.split(" ")[0],
          url: message.split(" ")[1],
          status: message.split(" ")[2],
          responseTime: message.split(" ")[3],
        };
        logger.info(JSON.stringify(logObject));
      },
    },
  })
);


const students =  []
let studId = 1

app.use(express.json());



//adding a new student
app.post("/students",(req,res)=>{
    logger.info("Adding a new student");
    const {name,rollno} = req.body;
    const newStudent = {
        id:studId++,
        name:name,
        rollno:rollno
    }
    students.push(newStudent);
    res.status(200).send(newStudent)
});

//getting all students
app.get("/students",(req,res)=>{
    res.status(201).send(students)
})

//getting a student with id
app.get("/students/:id",(req,res)=>{
    const idToFind = parseInt(req.params.id);
    const student = students.find(stud=>(stud.id===idToFind));
    if(!student){
        return res.status(404).send("Student not found")
    }
    res.status(202).send(student)
})

//deleting a student with id
app.delete("/students/:id",(req,res)=>{
    const idToDelete = parseInt(req.params.id);
    const indexToDelete = students.findIndex(stud=>(stud.id===idToDelete));
    if(indexToDelete===-1){
        return res.status(404).send("Student not found")
    }
    students.splice(indexToDelete,1);
    res.status(200).send(`Student deleted with id ${idToDelete}`)
})

//updating a student with id
app.put("/students/:id",(req,res)=>{
    const idToUpdate = parseInt(req.params.id);
    const student = students.find(stud=>(stud.id===idToUpdate));
    if(!student){
        return res.status(404).send(`Student not found with id ${idToUpdate}`)
    }
    const {name,rollno} = req.body;
    student.name=name;
    student.rollno=rollno;

    res.status(202).send(`Student updated with id ${idToUpdate}\n${JSON.stringify(student)}`);
    
})


app.listen(port,()=>{
    console.log(`Server is up and running at Port ${port}`)
})