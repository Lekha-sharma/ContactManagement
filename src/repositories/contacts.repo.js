import pool from "../config/db.js"


const findcontactsByUserId = async (userId) => {
    
    const findQuery = `
    SELECT id,name,email,phone,created_at
    FROM contacts
    WHERE user_id = $1;
    `

    const findValues = [userId]
    const result = await pool.query(findQuery, findValues)
    return result.rows  
}

const createContact = async ({ userId, phone, name, email }) => {
    const insert = `
        INSERT INTO contacts (user_id, phone, name, email)
        VALUES ($1, $2, $3, $4)
        RETURNING *;
    `;

    const values = [userId, phone, name, email];

    const result = await pool.query(insert, values);

    return result.rows[0];
};

const getContactById = async ({ contactId, userId }) => {
    
    const query = `
      SELECT id, name, email, phone, created_at
      FROM contacts
      WHERE id = $1 AND user_id = $2

    `
    const values = [contactId, userId]
    const contactQuery = await pool.query(query, values)
    
    return contactQuery.rows[0]

};

const updateContact = async ({name,email,phone, userId, contactId }) => {
    
    const updateQuery = `
    UPDATE contacts
    SET name = $1,
    email = $2,
    phone = $3
    WHERE id = $4 AND user_id= $5
    RETURNING id,name,email,phone,created_at
    `

    const updateValues = [name,email,phone,contactId, userId]
    const result = await pool.query(updateQuery, updateValues)
    
    return result.rows[0]
}
export {
    findcontactsByUserId, createContact
    , getContactById
    ,updateContact
}