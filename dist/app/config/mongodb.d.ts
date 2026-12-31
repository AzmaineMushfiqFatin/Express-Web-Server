import { MongoClient } from "mongodb";
export declare const client: MongoClient;
export declare function connectToMongoDB(): Promise<MongoClient | undefined>;
export declare function disconnectFromMongoDB(): Promise<void>;
//# sourceMappingURL=mongodb.d.ts.map