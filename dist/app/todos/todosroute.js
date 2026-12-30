import express, {} from "express";
import path from "path";
import fs from "fs";
const app = express();
const filepath = path.join(process.cwd(), "src", "app", "db", "todo.json");
export const todosRouter = express.Router();
app.use("/todos", todosRouter);
todosRouter.get("/", (req, res) => {
    const data = JSON.parse(fs.readFileSync(filepath, { encoding: "utf-8" }));
    res.json({
        message: "From get todos",
        data
    });
    console.log(data);
});
todosRouter.post('/create-todo', (req, res) => {
    const { title } = req.body;
    console.log(title);
    res.send('Hello World');
});
//# sourceMappingURL=todosroute.js.map