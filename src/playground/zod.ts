import { z } from "zod";


const nameSchema = z.string()

const result = nameSchema.safeParse(123)
console.log(result.error?.issues)


// 1. module : 19.5-5  e 7:00s e bolchen Service er moddhe red slip diya pathate parben then safeParse use kora. 
// (But amra ki vabe bujbo red slip ki and tar moddhe  try/catch , safeparse use na korle "BOOM" marar moton error mare dibe???) ONly 

