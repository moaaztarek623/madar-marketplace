const env = require("./config/env");

const port = env.PORT || 4000;

app.listen(port, (err) => {
    if (err){
        throw new Error(err);
    }else {
        console.log("listen on port:", port);
    }
});