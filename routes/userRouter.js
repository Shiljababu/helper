import express from "express"
import { addUser, fetchUserById, fetchUsers, removeUser } from "../controllers/userController.js"
import { updateUser } from "../helpers/userHelper.js"
const router = express.Router()
router.post("/users", addUser)
router.get("/users", fetchUsers)
router.get("/users",fetchUserById)
router.put("/users/:id",updateUser)
router.delete("/users/:id",removeUser)
export default router