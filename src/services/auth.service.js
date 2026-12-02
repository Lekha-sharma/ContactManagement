import {hashPassword, comparePassword} from "../utils/password.js"
import { createUser, findUserByEmail } from "../repositories/auth.repo.js"
import jwt from "jsonwebtoken"
const registerUser = async ({ username, email, password }) => {
   const passwordHash = await hashPassword(password)
    const createdUser = await createUser({
        username,
        email,
        passwordHash
    });
    return createdUser
}

const loginUser = async ({ email, password }) => {
     

    if (!email || !password) {
        throw new Error("Email and password are required");
    }
    const user = await findUserByEmail(email)

    if (!user) {
        throw new Error("Invalid email or password");
    }
    const validPassword = await comparePassword(password, user.passwordHash);

    if (!validPassword) {
        console.log("Invalid password");
    };

    const accessToken = jwt.sign(
    { id: user.id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
);
    
    return {
        id: user.id,
        email: user.email,
        username: user.username,
        accessToken
    };

};




export {registerUser,loginUser};