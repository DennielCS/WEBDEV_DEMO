const express = require("express");
const { connectDB } = require("./db");
const friendsRouter = require("./routes/friendsRouter");

const app = express();
app.use(express.json());

connectDB();

app.use("/", friendsRouter);

app.listen(3000, () => {
    console.log("Friends API is running on port 3000...");  
});