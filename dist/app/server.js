import { MongoClient } from "mongodb";
import application from "./app.js";
import { client } from "./config/mongodb.js";
const { app, port } = application;
let server;
const bootstrap = async () => {
    await client.connect();
    console.log("Connected to mongodb");
    server = app.listen(port, () => {
        console.log(`Example app listening on port ${port}`);
    });
};
bootstrap();
//# sourceMappingURL=server.js.map