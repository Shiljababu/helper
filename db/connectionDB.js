
// import { MongoClient } from "mongodb";
// const uri = "mongodb://127.0.0.1:27017"
// const client = new MongoClient(uri)
// let db
// export const connectDB = async()=>{
//     try{
//         await client.connect()
//         console.log("MongoDB connected successfully");
//         db = client.db("ecommerce")
        
//     }catch (err){
//         console.error("MongoDB connection failed", err);
        
//     }
// }

// export const getDB = ()=>{
//     if(!db){
//         throw new Error("Database not initialised.Call connectDB first")

//     }
//     return db
// }

import { MongoClient } from "mongodb";
const uri = "mongodb://127.0.0.1:27017"
const client = new MongoClient(uri)
let db;
export const connectDB = async ()=>{
    try{
        await client.connect()
        console.log("mongodb connection successfull");
        db = client.db("ecommerce")
    }catch(err){
        console.log("mongodb connection failed", err);
        
    }
}

export const getDB = ()=>{
    if (!db){
        throw new Error("Database not initialised.Call connectDB first");
        
    }
    return db
}