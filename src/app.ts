import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type Request, type Response } from "express";
import { db } from "./db";
import { userTable } from "./db/schema/users";

export const app = express();

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is root route",
		author: "PH",
	});
});


app.get("/api/users" , async(_req: Request , res: Response) => {
	const users = await db.select().from(userTable)
	res.status(200).json({
		success: true, 
		message: "Users retrived successfully",
		data: users
	})
})

app.post("/api/users", async(req:Request, res: Response)=> {
	const [user] = await db.insert(userTable).values(req.body).returning()
	res.status(201).json({
		success: true,
		message: "Users created successfully",
		data: user
	})
})

