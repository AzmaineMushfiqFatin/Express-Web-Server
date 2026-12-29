import express from 'express';
import fs from "fs";
import path from "path";
const app = express();
const port = 5000;
const filepath = path.join(process.cwd(), "src", "app", "db", "todo.json");
app.use(express.json());
const router = express.Router({ caseSensitive: true });
app.use("/", router);
router.get("/todos", (req, res) => {
    const data = JSON.parse(fs.readFileSync(filepath, { encoding: "utf-8" }));
    res.json({
        message: "From get todos",
        data
    });
    console.log(data);
});
app.get('/', (req, res) => {
    const data = fs.readFileSync(filepath, { encoding: "utf-8" });
    console.log(data);
    res.json(data);
});
app.get('/todos/:title/:body', (req, res) => {
    console.log("From query", req.query);
    console.log("From params", req.params);
    const data = fs.readFileSync(filepath, { encoding: "utf-8" });
    res.json(data);
});
app.post('/todos/create-todo', (req, res) => {
    const { title } = req.body;
    console.log(title);
    res.send('Hello World');
});
export default { app, port };
//# sourceMappingURL=app.js.map