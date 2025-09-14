/*
    /todos => GET - All todos.
    /todos/create-todo => POST - Create a todo.
    /todo?title=prisma => GET - a single Todo.
    /todo/update-todo => PATCH - Update a Todo.
    /todo/delete-todo => DELETE - Delete a Todo.
*/

// const data = [
//     {
//         title: "NodeJs",
//         body: "Learning plan NodeJs"
//     },
//     {
//         title: "Typescript",
//         body: "Learning Typescript"
//     }
// ]

const http = require("http");
const path = require("path");
const fs = require("fs");

const filePath = path.join(__dirname, "./db/todo.json");

const server = http.createServer((req, res) => {
    //  res.end("Welcome to Todo App server.");
    // console.log(req.method);

    const url = new URL(req.url, `http://${req.headers.host}`);
    // console.log(url);
    const pathname = url.pathname;
    // console.log(pathname );

    if (req.url === "/" && req.method === "GET") {
        res.end("Welcome to Todo App server.");
    }

    // Get all Todos
    else if (req.url === "/todos" && req.method === "GET") {
        const data = fs.readFileSync(filePath, { encoding: 'utf-8' });
        // 1st way
        res.writeHead(200, {
            "content-type": "application/json",
            // "email": 'masud@gmail.com'
        })

        // 2nd way
        // res.setHeader("content-type", "application/json")
        // res.statusCode = 200
        // res.end(JSON.stringify(data))
        res.end(data);
        // res.end("All todos here...");
    }

    // Post a Todo
    else if (req.url === "/todos/create-todo" && req.method === "POST") {
        let data = "";
        req.on("data", (chunk) => {
            data = data + chunk;
        })

        req.on("end", () => {
            // console.log(data);
            // const parseData = JSON.parse(data);
            // console.log(parseData);

            const { title, body } = JSON.parse(data);
            // console.log(title, body);
            const createdAt = new Date().toLocaleString();
            // console.log(createdAt);

            const allTodos = fs.readFileSync(filePath, { encoding: 'utf-8' });
            // console.log(allTodos);
            const parseAllTodos = JSON.parse(allTodos);
            // console.log(parseAllTodos);

            parseAllTodos.push({ title, body, createdAt });

            fs.writeFileSync(filePath, JSON.stringify(parseAllTodos, null, 2), { encoding: 'utf-8' });

            res.end(JSON.stringify({ title, body, createdAt }, null, 2));
            // res.end("Todo created...");
        })
    }

    // Get a single Todo
    else if (pathname === "/todo" && req.method === "GET") {
        // console.log(req.url, "Single Todo");
        // console.log("Single Todo");
        const title = url.searchParams.get("title");
        // console.log(title);
        const data = fs.readFileSync(filePath, { encoding: "utf-8" });
        // console.log(data);
        const parseData = JSON.parse(data);
        // console.log(parseData);
        const singleTodo = parseData.find((todo) => todo.title === title);
        // console.log(singleTodo);
        const stringifyTodo = JSON.stringify(singleTodo);
        // console.log(stringifyTodo);
        res.writeHead(200, {
            "content-type": "application/json"
        })
        res.end(stringifyTodo);
    }

    // Update a single Todo
    else if (pathname === "/todo/update-todo" && req.method === "PATCH") {
        const title = url.searchParams.get("title");
        // console.log(title);

        let data = "";
        req.on("data", (chunk) => {
            data = data + chunk;
        })

        req.on("end", () => {
            // console.log(data);
            const { body } = JSON.parse(data);
            // console.log(body);
            const allTodos = fs.readFileSync(filePath, { encoding: 'utf-8' });
            // console.log(allTodos);
            const parsedAllTodos = JSON.parse(allTodos);
            // console.log(parsedAllTodos);
            const todoIndex = parsedAllTodos.findIndex(
                (todo) => todo.title === title
            );
            // console.log(todoIndex);
            parsedAllTodos[todoIndex].body = body;

            fs.writeFileSync(filePath, JSON.stringify(parsedAllTodos, null, 2), { encoding: 'utf-8' });

            res.end(JSON.stringify({
                title,
                body,
                createdAt: parsedAllTodos[todoIndex].createdAt
            }, null, 2)
            );
        })
        // console.log("Update a single Todo");
        // res.end("Update a single Todo");
    }

    // Delete a single Todo
    else if (pathname === "/todo/delete-todo" && req.method === "DELETE") {
        const title = url.searchParams.get("title");
        // console.log(title);
        const allTodos = fs.readFileSync(filePath, { encoding: 'utf-8' });
        const parsedAllTodos = JSON.parse(allTodos);
        // console.log(parsedAllTodos);
        const todoIndex = parsedAllTodos.findIndex(
            (todo) => todo.title === title
        )
        // console.log(todoIndex);

        if (todoIndex === -1) {
            res.end("❌ Todo Not Found!")
        } else {
            parsedAllTodos.splice(todoIndex, 1);

            fs.writeFileSync(filePath, JSON.stringify(parsedAllTodos, null, 2), { encoding: "utf-8" });

            res.end("✅ Todo Deleted Successfully.")
        }

        // console.log("Delete a single Todo");
        // res.end("Delete a single Todo")
    }

    // Route NOT Found
    else {
        res.end("❌ Route Not Found!");
    }
})

server.listen(5000, "127.0.0.1", () => {
    console.log("✅ Server listen to port 5000");
})