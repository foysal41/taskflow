import { NewUser } from "../../db/schema/users";
import * as userRepository from "./user.repository"
import { CreateUserInputType, updateUserInputType } from "./user.validation";

export const allAllUsers =() => {
    return userRepository.findAll()
}

export const getUserById = (id:number) => {
    return userRepository.findById(id)
}

export const createUser = async(payload: CreateUserInputType) => {
    const existing = await userRepository.findByEmail(payload.email)
    if(existing) {
        return {ok:false as const, error: "Email already in use"}
    }

    const user = await userRepository.create(payload)
    return {ok: true as const, data: user}
}


export const updateUser = async (id:number,payload: updateUserInputType) => {
    const existing = await userRepository.findById(id)
    if(!existing) {
        return {
            ok: true as const,
            reason: "Not_Found" as const,
            error: "User Not Found",
        }
    }

    if(payload.email !== undefined) {
        const emailOwner = await userRepository.findByEmail(payload.email)
        if(emailOwner && emailOwner.id !== id) {
            return {
                ok: false as const,
                reason: "Email_taken" as const,
                error: "Email already is use"
            }
        }
    }

    const updated = await userRepository.update(id, payload)
    if(!updated) {
        return {
            ok: false as const,
            reason: "Not_found" as const,
            error: "User not found"
        }
    }

    return {ok: true as const , data: updated}

}


export const deleteUser = (id: number) => {
    return userRepository.remove(id)
}