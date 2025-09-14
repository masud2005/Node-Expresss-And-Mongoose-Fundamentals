import express, { Request, Response } from "express";
import { client } from "../config/mongodb";
import { ObjectId } from "mongodb";

export const todosRouter = express.Router();

// Get all todos
todosRouter.get('/', async (req: Request, res: Response) => {
    const db = await client.db("todosDB");
    const collection = await db.collection("todos");
    const cursor = await collection.find();
    const todos = await cursor.toArray();
    res.json(todos);
})

// Insert a todo
todosRouter.post('/create-todo', async (req: Request, res: Response) => {
    const { title, description, priority } = req.body;
    // console.log(title, description, priority);
    const db = await client.db("todosDB");
    const collection = await db.collection("todos");
    const insertTodo = await collection.insertOne({
        title: title,
        description: description,
        priority: priority,
        isCompleted: false
    })
    res.send(insertTodo);
})

// Get a single todo
todosRouter.get("/:id", async (req: Request, res: Response) => {
    const id = req.params.id;
    // console.log(id);
    const db = await client.db("todosDB");
    const collection = await db.collection("todos");

    const filter = await { _id: new ObjectId(id) }
    const singleTodo = await collection.findOne(filter);

    res.json(singleTodo)
})

// Update todo
todosRouter.put('/update-todo/:id', async (req: Request, res: Response) => {
    const id = req.params.id;
    // console.log(id);
    const { title, description, priority, isCompleted } = req.body;

    const db = await client.db("todosDB");
    const collection = await db.collection("todos");

    const filter = await { _id: new ObjectId(id) }

    const updatedTodo = await collection.updateOne(filter, {
        $set: {
            title,
            description,
            priority,
            isCompleted
        }
    },
        { upsert: true }
    )

    res.json(updatedTodo);
})

// Delete a todo
todosRouter.delete('/delete-todo/:id', async (req: Request, res: Response) => {
    const id = req.params.id;
    // console.log(id);
    const db = await client.db("todosDB");
    const collection = await db.collection("todos");

    const filter = await { _id: new ObjectId(id) }
    const deletedTodo = await collection.deleteOne(filter);
    res.json({
        message: "Deleted successfully."
    })
})