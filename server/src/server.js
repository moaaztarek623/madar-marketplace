const app = require("./app");
const connectDb = require("./config/database");
const env = require("./config/env");

const port = env.PORT || 4000;

connectDb();

app.listen(port, (err) => {
    if (err){
        throw new Error(err);
    }else {
        console.log("listen on port:", port);
    }
});