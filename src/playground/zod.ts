import { z } from "zod";
import { createUserSchema } from "../modules/user/user.validation";



const result = createUserSchema.safeParse({
    name: " ",
    age: -5,
    email: "abc"
})

if(!result.success){
    console.log("message: " , result.error.issues[0]?.message)
    console.log("error" , z.flattenError(result.error))
}


// 1. module : 19.5-5  e 7:00s e bolchen Service er moddhe red slip diya pathate parben then safeParse use kora. 
// (But amra ki vabe bujbo red slip ki and tar moddhe  try/catch , safeparse use na korle "BOOM" marar moton error mare dibe???) ONly 

