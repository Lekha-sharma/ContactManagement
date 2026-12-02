import bcrypt from "bcrypt"
 
const hashPassword = async (password) => {

    const hashedPassword = await bcrypt.hash(password, 12)
    return hashedPassword;
    
};

const comparePassword = async (password,hashedPassword) => {
    
    const comparedPassword = await bcrypt.compare(password, hashedPassword)
    return comparedPassword;
    
}
export  {hashPassword, comparePassword} ;