"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.todosRouter = void 0;
const express_1 = __importDefault(require("express"));
const mongodb_1 = require("../config/mongodb");
const mongodb_2 = require("mongodb");
exports.todosRouter = express_1.default.Router();
// Get all todos
exports.todosRouter.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const db = yield mongodb_1.client.db("todosDB");
    const collection = yield db.collection("todos");
    const cursor = yield collection.find();
    const todos = yield cursor.toArray();
    res.json(todos);
}));
// Insert a todo
exports.todosRouter.post('/create-todo', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { title, description, priority } = req.body;
    // console.log(title, description, priority);
    const db = yield mongodb_1.client.db("todosDB");
    const collection = yield db.collection("todos");
    const insertTodo = yield collection.insertOne({
        title: title,
        description: description,
        priority: priority,
        isCompleted: false
    });
    res.send(insertTodo);
}));
// Get a single todo
exports.todosRouter.get("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    // console.log(id);
    const db = yield mongodb_1.client.db("todosDB");
    const collection = yield db.collection("todos");
    const filter = yield { _id: new mongodb_2.ObjectId(id) };
    const singleTodo = yield collection.findOne(filter);
    res.json(singleTodo);
}));
// Update todo
exports.todosRouter.put('/update-todo/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    // console.log(id);
    const { title, description, priority, isCompleted } = req.body;
    const db = yield mongodb_1.client.db("todosDB");
    const collection = yield db.collection("todos");
    const filter = yield { _id: new mongodb_2.ObjectId(id) };
    const updatedTodo = yield collection.updateOne(filter, {
        $set: {
            title,
            description,
            priority,
            isCompleted
        }
    }, { upsert: true });
    res.json(updatedTodo);
}));
// Delete a todo
exports.todosRouter.delete('/delete-todo/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    // console.log(id);
    const db = yield mongodb_1.client.db("todosDB");
    const collection = yield db.collection("todos");
    const filter = yield { _id: new mongodb_2.ObjectId(id) };
    const deletedTodo = yield collection.deleteOne(filter);
    res.json({
        message: "Deleted successfully."
    });
}));
