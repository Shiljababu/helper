import { createUser, getUserById, getUsers, updateUser } from "../helpers/userHelper.js"

export const addUser = async (req, res)=>{
    try{
        const user = await createUser(req.body)
        res.status(201).json(user)
    }catch (error){
        res.status(500).json({error:error.message})
    }
}

export const fetchUsers = async(req, res)=>{
    try{
        const users = await getUsers()
        res.json(users)
    }catch(error){
        res.status(500).json({error:error.message})
    }
}

export const fetchUserById = async(req, res)=>{
    try{
        const id = req.params.id
        const user = await getUserById((id))
        if (!user){
            return res.status(404).json({message:"User not found"})
        }
        res.json(user)
    }catch(error){
        res.status(500).json({error:error.message})
    }
}

export const modifyUser = async(req, res)=>{
    try{
        const id = req.params.id
        const updateData = req.body
        const updated = await updateUser(id, updateData)
        if (!updated){
            return res.status(404).json({message:"User not found"})
        }
        res.json({message:"User updated successfully"})
    }catch(error){
        res.status(500).json({error:error.message})
    }
}

// / Delete User
export const removeUser = async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await deleteUser(id);

    if (!deleted) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message});
}
};