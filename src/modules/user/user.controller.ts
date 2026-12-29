import { Request, Response } from "express";
import * as userService from "./user.service"
import { sendResponse } from "../../utilits/sendResponse";




export const createUser = async(req:Request, res:Response) => {
    const result = await userService.createUser(req.body)
    if(!result.ok) {
        sendResponse(res, {
            statusCode: 409,
            success: false,
            message: result.error
        })
        return 
    }

    sendResponse(res,{
        statusCode: 201,
        success: true, 
        message : "User created successfully",
        data: result.data
    })
}


export const getAllUsers = async(_req:Request, res:Response) => {
    const users = await userService.allAllUsers()
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Users retrived successfully",
        data: users
    })
}



export const getUserById = async(req:Request, res:Response) => {
    const id = Number(req.params.id)
    const user = await userService.getUserById(id)
    if(!user) {
        sendResponse(res, {
            statusCode: 404,
            success: false,
            message: "User not found",

        })   
        return
    }

    sendResponse(res, {
        statusCode: 404,
        success: true,
        message: "User retrived successfully",
        data: user,
    })
}


export const updateUserById = async(req:Request, res:Response) => {
    const id = Number(req.params.id)
    const result = await userService.updateUser(id, req.body)
    if(!result.ok) {
        const statusCode = result.reason === "Not_found" ? 404 : 409
        res.status(statusCode).json({
            success: false,
            message: result.error
        })

    }

    res.status(200).json({
        success: true,
        message: "User data Update successfully",
        data: result.data
    })
}


export const deleteUser = async(req:Request, res:Response)=> {
    const id = Number(req.params.id)
    const user = await userService.deleteUser(id)
    if(!user) {
        res.status(404).json({success: false, message: "User Not Found"})
        return
    }

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "User deleted successfully",
        data: user,
    })
}