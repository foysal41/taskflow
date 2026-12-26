import { Request, Response } from "express";
import * as userService from "./user.service"


export const createUser = async(req:Request, res:Response) => {
    const result = await userService.createUser(req.body)
    if(!result.ok) {
        res.status(409).json({
            success: false, 
            message: result.error
        })
        return
    }

    res.status(201).json({
        success: true,
        message: "User created successfully",
        data: result.data
    })
}


export const getAllUsers = async(_req:Request, res:Response) => {
    const users = await userService.allAllUsers()
    res.status(200).json({
        success: true,
        message: "Users retrived successfully",
        data: users
    })
}



export const getUserById = async(req:Request, res:Response) => {
    const id = Number(req.params.id)
    const user = await userService.getUserById(id)
    if(!user) {
        res.status(404).json({
            success: false,
            message: "User not found",
            data: user
        })

        return
    }

    res.status(200).json({
        success: true,
        message: "User retrived successfully",
        data: user,
    })
}


export const updateUserById = async(req:Request, res:Response) => {
    const id = Number(req.params.id)
    const user = await userService.getUserById(id)
    if(!user) {
        res.status(404).json({
            success: false,
            message: "User Not Found",
            data: user
        })

        return 
    }

    res.status(200).json({
        success: true,
        message: "User data Update successfully",
        data: user
    })
}