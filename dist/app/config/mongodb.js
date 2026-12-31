import { MongoClient } from "mongodb";
export const client = new MongoClient("mongodb+srv://mongodb:12345@cluster0.ta7pgcp.mongodb.net/todosDB");
export async function connectToMongoDB() {
    try {
        await client.connect();
        console.log("You successfully connected to MongoDB!");
        return client;
    }
    catch (err) {
        console.dir(err);
    }
}
// Call this only when your application terminates
export async function disconnectFromMongoDB() {
    await client.close();
}
//# sourceMappingURL=mongodb.js.map