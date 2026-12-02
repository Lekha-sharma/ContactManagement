import pool from "../config/db.js"

const createUser = async ({ username, email, passwordHash }) => {
    
    const query = `
       INSERT INTO users(username,email,password_hash)
       VALUES($1,$2,$3)
       RETURNING id, username, email, created_at
    `
    const values = [username, email, passwordHash]
    const result = await pool.query(query, values)
    return result.rows[0]
};

const findUserByEmail = async (email) => {

    const findQuery = `
        SELECT id, username, email, password_hash AS "passwordHash"

        FROM users
        WHERE email = $1
    `

    const findValues = [email]
    const result = await pool.query(findQuery, findValues)
    return result.rows[0]

}

export {createUser, findUserByEmail}