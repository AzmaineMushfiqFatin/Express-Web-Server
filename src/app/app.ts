import express from 'express'
import fs from "fs"
import type { Application, Request, Response } from 'express';
import path from "path"
import { todosRouter } from './todos/todosroute.js';

const app: Application = express();
const port = 5000;
const filepath = path.join(process.cwd(), "src", "app", "db", "todo.json");

app.use(express.json())


// const todosRouter = express.Router({ caseSensitive: true });
const usersRouter = express.Router()
app.use("/", todosRouter)
app.use("/users", usersRouter)

// todosRouter.get("/todos", (req : Request, res : Response) => {
  
//   const data = JSON.parse(fs.readFileSync(filepath, {encoding: "utf-8"}))
//   res.json({
//     message: "From get todos",
//     data
//   });
//   console.log(data)
// });

// app.get('/', (req : Request, res : Response) => {
//   const data = fs.readFileSync(filepath, {encoding: "utf-8"})
//   console.log(data)
//   res.json(data);
// });

// app.get('/todos/:title/:body', (req : Request, res : Response) => {
//   console.log("From query", req.query)
//   console.log("From params", req.params)
//   const data = fs.readFileSync(filepath, {encoding: "utf-8"})
//   res.json(data);
// });

// app.post('/todos/create-todo', (req : Request, res : Response) => {
//   const {title} = req.body;
//   console.log(title)
//   res.send('Hello World');
// });
export default {app, port};