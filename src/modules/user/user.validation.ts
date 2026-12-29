import { z } from "zod";


export const createUserSchema = z.object({
    name: z.string({error: "name must be text, 1-255 char"}).trim().min(1, {error: "Name must be text 1-255"}).max(255, {error: "name must be text 1-255 char"}),
    age: z.int({error: "age must be a whole number,  0 or more"}).min(1, {error: "Name must be text 1-255"}),
    email:z.email({error: "email is not valid"}).max(255, {error: "Email is not valid"}).toLowerCase()
})

export const updateUserSchema = createUserSchema.exactPartial().refine((data)=>Object.keys(data).length > 0, {
    error: "Send at least one field to update"
})

export type CreateUserInputType = z.infer<typeof createUserSchema>
export type updateUserInputType = z.infer<typeof updateUserSchema>