import { loginUser, registerUser } from "../services/auth.service.js";
import { verifyJwt } from "../middleware/auth.middleware.js";
import { findUserByEmail } from "../repositories/auth.repo.js";
const registerUserController = async (req, res) => {
    const { username, email, password } = req.body
    
    if (!username || !email || !password) {
        return res.status(400)
            .json({
                success: false,
                message: "Username, email and password are required"
            });
    }
    const user = await registerUser({
        username,
        email,
        password
    })
     return res.status(201)
            .json({
                "success": true,
                "message": "User registered successfully",
                "data": user
            });
}
const loginUserController = async (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and password are required"
        });
    }

    const user = await loginUser({
        email,
        password
    });

    return res.status(200).json({
        success: true,
        message: "Login successful",
        data: user
    });
};




export { registerUserController, loginUserController };