import express, { type Application, type Request, type Response } from "express"
import path from "path"
import fs from "fs"
import { client } from "../config/mongodb.js";

const app: Application = express()
const filepath = path.join(process.cwd(), "src", "app", "db", "todo.json");

export const todosRouter = express.Router();
app.use(express.json())
app.use("/todos", todosRouter)

todosRouter.get("/", async (req : Request, res : Response) => {
  const db = await client.db("todosDB")
  const collection = await db.collection("todos")
  const cursor = collection.find({})
  const todos = await cursor.toArray()

  res.json(todos)
  
});

// Getting all the data posted from the database 

todosRouter.get("/:title", (req : Request, res : Response) => {
  const {title} = req.params
  const data = JSON.parse(fs.readFileSync(filepath, {encoding: "utf-8"}))
  const todo = data.find(
    (t: {title: string}) => t.title === title)
  
  res.json({
    message: "From get todos title",
    data: todo
  });
  console.log(todo)
}); 

// Posting all the data from users and storing into the database 
todosRouter.post('/create-todo', async (req: Request, res: Response) => {
  const {title, description, priority} = req.body
  const db = await client.db("todosDB")
  const collection = await db.collection("todos")
  await collection.insertOne({
    title: title,
    description: description,
    priority: priority,
    isCompleted: false
  })
  const cursor = collection.find({})
  const todos = await cursor.toArray()

  res.json(todos)
})