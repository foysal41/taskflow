import { Router } from "express";
import * as userController from "./user.controller"


export const userRoutes = Router()

userRoutes.post("/create", userController.createUser)
userRoutes.get("/", userController.getAllUsers)
userRoutes.get("/:id", userController.getUserById)
userRoutes.patch("/:id", userController.updateUserById)
userRoutes.delete("/:id" , userController.deleteUser)