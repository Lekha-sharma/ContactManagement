import express from "express";
import router from "./routes/auth.routes.js";
import contactsRouter from "./routes/contact.routes.js";
// creates express application 
const app = express();

app.use(express.json()); //parsing incoming json request bodies 

app.get("/health", (req, res) => { //health check whether api server is running or not 
    res.status(200).json({
        success: true,
        message: "contact management api is running"
    });
});
app.use("/api/v1/auth", router)
app.use("/api/v1/contacts", contactsRouter)

export default app;   
