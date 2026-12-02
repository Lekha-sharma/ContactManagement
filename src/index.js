import "dotenv/config";
import pool from "./config/db.js";
import app from "./app.js";


const PORT = process.env.PORT || 8000
const startServer = async () => {
    try {
        await pool.query("SELECT 1")
        console.log("POSTGRESS IS CONECTED SUCCESSFULLY")

        app.listen(PORT, () => {
            console.log(`app is running on PORT = ${PORT}`)
        });
    } catch (error) {
        console.log("Failed to start the server", error.message);
        process.exit(1);
    }
};

startServer();