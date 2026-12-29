import { Router } from "express";
import * as userController from "./user.controller"
import { validateRequest } from "@/middlewares/validateRequest";
import { createUserSchema, updateUserSchema } from "@/modules/user/user.validation";



export const userRoutes = Router()

userRoutes.post("/create",validateRequest(createUserSchema), userController.createUser)
userRoutes.get("/", userController.getAllUsers)
userRoutes.get("/:id", userController.getUserById)
userRoutes.patch("/:id", validateRequest(updateUserSchema), userController.updateUserById)
userRoutes.delete("/:id" , userController.deleteUser)