const express = require("express");
const session = require("express-session");
const reqState = require("./constants/reqState.constants.js");
const { rateLimit, MINUTE } = require("express-rate-limit");
const categoryRouter = require("./routes/category.route.js");

const app = express();

const limiter = rateLimit({
    windowMs: 20 * MINUTE,
    limit: 30,
    message: {msg: "Too many requests"}
});

app.use(express.json({ limit: '40kb' }));
app.use("/", limiter);

app.use("/api/category", categoryRouter);

app.post("/api/category", async (req, res) => {
    try {
        const category = await new Category(req.body);

        await category.save();

        res.status(201).json({msg: "Category created successfully", category});
    } catch (error) {
        res.status(400).json({msg: "Failed to create category", error: error.message});
    }
});

app.all('{*splat}', (req, res) => {
    return res.status(404).json({status: reqState.FAIL, msg: "source not found"});
});

app.use((err, req, res, next) => {
    res.status(500).json({status: reqState.FAIL, error: err.message});
});

module.exports = app;
