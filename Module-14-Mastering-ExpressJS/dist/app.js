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
const express_1 = __importDefault(require("express"));
const todos_routes_1 = require("./app/todos.routes");
const app = (0, express_1.default)();
app.use(express_1.default.json());
// const todosRouter = express.Router();
app.use("/todos", todos_routes_1.todosRouter);
// use middleware
app.get('/', (req, res, next) => {
    console.log({
        url: req.url,
        method: req.method,
        header: req.header
    });
    // console.log(something);
    next();
}, (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        res.json("Welcome to Todo app...");
    }
    catch (error) {
        next(error);
    }
}));
// Router not found
app.use((req, res, next) => {
    res.status(404).json("Rount not found!");
});
// Global error handler
app.use((error, req, res, next) => {
    if (error) {
        console.log("Error", error);
        res.status(400).json({ message: "Something went wrong from global error handler", error });
    }
});
exports.default = app;
