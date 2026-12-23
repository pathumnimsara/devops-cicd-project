
const express = require("express");

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

// Temporary task storage
let tasks = [
    {
        id: 1,
        title: "Learn Docker",
        completed: true
    },
    {
        id: 2,
        title: "Learn Kubernetes",
        completed: false
    }
];

// Home endpoint
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to DevOps Task API",
        version: "1.0.0"
    });
});

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        uptime: process.uptime()
    });
});

// Get all tasks
app.get("/api/tasks", (req, res) => {
    res.json(tasks);
});

// Add new task
app.post("/api/tasks", (req, res) => {
    const { title } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            message: "Task title is required"
        });
    }

    const newTask = {
        id: Date.now(),
        title: title.trim(),
        completed: false
    };

    tasks.push(newTask);

    res.status(201).json({
        message: "Task created successfully",
        task: newTask
    });
});

// Complete a task
app.patch("/api/tasks/:id", (req, res) => {
    const task = tasks.find(
        t => t.id === Number(req.params.id)
    );

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    task.completed = true;

    res.json({
        message: "Task completed",
        task
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
