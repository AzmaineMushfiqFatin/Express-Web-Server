import express from 'express'
import fs from "fs"
import type { Application, Request, Response } from 'express';
import path from "path"
import { todosRouter } from './todos/todosroute.js';

const app: Application = express();
const port = 5000;
const filepath = path.join(process.cwd(), "src", "app", "db", "todo.json");

app.use(express.json())


const usersRouter = express.Router()
app.use("/", todosRouter)
app.use("/users", usersRouter)


export default {app, port};