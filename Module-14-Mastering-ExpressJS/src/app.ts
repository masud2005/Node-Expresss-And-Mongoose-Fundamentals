import express, { Application, NextFunction, Request, Response } from 'express';
import { todosRouter } from './app/todos.routes';
const app: Application = express();


app.use(express.json());

// const todosRouter = express.Router();
app.use("/todos", todosRouter);


// use middleware
app.get('/', (req: Request, res: Response, next: NextFunction) => {
    console.log(
        {
            url: req.url,
            method: req.method,
            header: req.header
        }
    );
    // console.log(something);
    next();
}, async (req: Request, res: Response, next: NextFunction) => {
    try {
        res.json("Welcome to Todo app...");
    } catch (error) {
        next(error);
    }
})

// Router not found
app.use((req: Request, res: Response, next: NextFunction) => {
    res.status(404).json("Rount not found!");
})

// Global error handler
app.use((error: any, req: Request, res: Response, next: NextFunction) => {
    if(error) {
        console.log("Error", error);
        res.status(400).json({message: "Something went wrong from global error handler", error});
    }
})



export default app;
