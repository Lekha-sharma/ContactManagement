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

const updateContact = async ({ fields, values, userId, contactId }) => {

    const setClause = fields
        .map((field, index) => `${field} = $${index + 1}`)
        .join(", ")

    const updateQuery = `
        UPDATE contacts
        SET ${setClause}
        WHERE id = $${fields.length + 1}
        AND user_id = $${fields.length + 2}
        RETURNING id, name, email, phone, created_at
    `

    const updateValues = [...values, contactId, userId]

    const result = await pool.query(updateQuery, updateValues)

    return result.rows[0]
}

const deleteContact = async ({ userId, contactId }) => {
    
    const deleteQuery = `
     DELETE FROM contacts
     WHERE id = $1 AND user_id = $2
     RETURNING id, name, email, phone;

    `
    const deletedFields = [contactId,userId]

    const result = await pool.query(deleteQuery, deletedFields)
    return result.rows[0]


}

const deleteBulkContacts = async ({userId,contactIds}) => {
    
const deleteBulk =`
   DELETE FROM contacts
   WHERE id = ANY($1) AND user_id = $2
   RETURNING id,name,email,phone
`
    const deletedContacts = [contactIds, userId]
    const result =await pool.query (deleteBulk, deletedContacts)
    return result.rows
}

const blockContact = async ({ contactId, userId, isBlocked }) => {
    
    const blockQuery = `
      UPDATE contacts
      SET is_blocked = $1
      WHERE id = $2 AND user_id = $3
      RETURNING id,name,email,phone,is_blocked
    `

    const values = [isBlocked, contactId, userId]
    const query = await pool.query(blockQuery, values)
    
    return query.rows[0]
}

const searchContact = async ({  userId, searchTerm }) => {
    
    const searchQuery = `
       SELECT id,name,phone
       FROM contacts
       WHERE (  
            name ILIKE $1
            OR email ILIKE $1
            OR phone ILIKE $1
        )
         AND user_id = $2
       `
    const searchedValues = [`%${searchTerm}%`, userId]
    

    console.log("Search term:", searchTerm)
    console.log("User ID:", userId)
    console.log("SQL values:", searchedValues)
    
    const query = await pool.query(searchQuery, searchedValues)
    
    console.log("Search results:", query.rows)

    return query.rows
    
}

const filterContact = async ({ userId, isBlocked}) => {
    const filterQuery = `
     SELECT id, name, email, phone, is_blocked
    FROM contacts
    WHERE is_blocked = $1
    AND user_id = $2;`
    
    const values = [isBlocked, userId]
    const result = await pool.query(filterQuery, values)
    return result.rows;

};

const setLimitContact = async ({ userId, limit, offset , sortBy, orderBy }) => {
    const limitQuery = `
    SELECT id, name, email, phone, created_at
  FROM contacts
  WHERE user_id = $1
  ORDER BY ${sortBy} ${orderBy} ,id ASC 
  LIMIT $2
   OFFSET $3;
    `   

    const values = [userId, limit, offset]
    const result = await pool.query(limitQuery, values)
    return result.rows
    
};
export {
    findcontactsByUserId, createContact
    , getContactById
    , updateContact
    , deleteContact
    , deleteBulkContacts
    , blockContact
    , searchContact
    , filterContact
    ,setLimitContact

}