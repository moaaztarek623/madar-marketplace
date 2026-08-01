const express = require("express");
const session = require("express-session");
const reqState = require("./constants/reqState.constants.js");
const { rateLimit, MINUTE } = require("express-rate-limit");
const categoryRouter = require("./routes/category.route.js");
const userRouter = require("./routes/user.route.js");
const cookieParser = require("cookie-parser");
const seed = require("./config/seed.js");

const app = express();



const limiter = rateLimit({
    windowMs: 20 * MINUTE,
    limit: 30,
    message: {msg: "Too many requests"}
});

app.use(express.json({ limit: '40kb' }));
app.use("/", limiter);

app.use(cookieParser());

app.use("/api/user", userRouter);
app.use("/api/category", categoryRouter);

app.all('{*splat}', (req, res) => {
    return res.status(404).json({ status: reqState.FAIL, msg: "source not found" });
});

app.use((err, req, res, next) => {
    res.status(500).json({ status: reqState.FAIL, error: err.message });
});

module.exports = app;
