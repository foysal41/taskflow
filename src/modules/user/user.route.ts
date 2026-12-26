import { Router } from "express";
import * as userController from "./user.controller"


export const userRoutes = Router()

userRoutes.post("/create", userController.createUser)
userRoutes.get("/", userController.getAllUsers)
userRoutes.get("/:id", userController.getUserById)
userRoutes.post("/update/:id", userController.updateUserById)