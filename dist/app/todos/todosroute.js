import express, { request } from "express";
import path from "path";
import fs from "fs";
import { client } from "../config/mongodb.js";
import { ObjectId } from "mongodb";
import { error } from "console";
const app = express();
export const todosRouter = express.Router();
app.use(express.json());
app.use("/todos", todosRouter);
// Getting all the data posted from the database 
todosRouter.get("/", async (req, res, next) => {
    try {
        {
            const db = await client.db("todosDB");
            const collection = await db.collection("todos");
            const cursor = collection.find({});
            const todos = await cursor.toArray();
            res.json(todos);
        }
    }
    catch (error) {
        next(error);
    }
});
// Posting all the data from users and storing into the database 
todosRouter.post('/create-todo', async (req, res) => {
    try {
        const { title, description, priority } = req.body;
        const db = await client.db("todosDB");
        const collection = await db.collection("todos");
        await collection.insertOne({
            title: title,
            description: description,
            priority: priority,
            isCompleted: false
        });
        const cursor = collection.find({});
        const todos = await cursor.toArray();
        res.json(todos);
    }
    catch (error) {
        res.status(500).json({ message: "Something went wrong, try again" });
    }
});
// Getting a single todo
todosRouter.get("/:id", async (req, res) => {
    const singleId = req.params.id?.toString();
    const db = await client.db("todosDB");
    const collection = await db.collection("todos");
    const singleTodo = await collection.findOne({ _id: new ObjectId(singleId) });
    res.json(singleTodo);
});
// Updating a single todo
todosRouter.put("/update-todo/:id", async (req, res) => {
    const singleId = req.params.id?.toString();
    const { title, description, priority, isCompleted } = req.body;
    const db = await client.db("todosDB");
    const collection = await db.collection("todos");
    const filter = { _id: new ObjectId(singleId) };
    const updatedTodo = await collection.updateOne(filter, { $set: { title, description, priority, isCompleted } }, { upsert: true });
    res.json(updatedTodo);
});
// Deleting a single todo
todosRouter.delete("/delete-todo/:id", async (req, res) => {
    const singleId = req.params.id?.toString();
    const db = await client.db("todosDB");
    const collection = await db.collection("todos");
    const data = await collection.deleteOne({ _id: new ObjectId(singleId) });
    console.log("Data deleted", data);
    res.json({
        message: "Deleted Successfully"
    });
});
app.get('/some-route', (req, res) => {
    // …logic that determines the resource is missing
    res.status(404).send('Sorry, we cannot find that!');
});
app.use((error, req, res, next) => {
    if (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong, try again", error });
    }
});
//# sourceMappingURL=todosroute.js.map