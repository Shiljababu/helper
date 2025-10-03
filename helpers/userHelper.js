import { getDB } from "../db/connectionDB.js";
export const createUser = async(userData)=>{
    const db = getDB()
    const result = await db.collection("users").insertOne({...userData,createdAt:new Date()})
    return {...userData, _id:result.insertedId}
}


// get all users
export const getUsers=async()=>{
    const db = getDB()
    return db.collection("users").find().toArray()
}

// get user by id 
export const getUserById = async(id)=>{
    const db = getDB()
    return db.collection("users").findOne({_id:id})
}

// update users
export const updateUser = async(id, updateData)=>{
    const db = getDB()
    const result = await db.collection("users").updateOne({_id:id},{$set: updateData})
    return result.modifiedCount > 0;
}



// Delete User
export const deleteUser = async (id) => {
  const db = getDB();
  const result = await db.collection("users").deleteOne({ _id: id });
  return result.deletedCount > 0;
};