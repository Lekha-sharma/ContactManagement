import { findcontactsByUserId , createContact,getContactById, updateContact} from "../repositories/contacts.repo.js";

const getContactsByUserId = async (userId) => {
    
    const contacts = await findcontactsByUserId(userId);
   
    return contacts;

}

const getCreateContact = async ({ userId, phone, name, email }) => {
        
    const getContact = await createContact({ userId, phone, name, email })
    return getContact;

};

const getSpecificContact = async ({contactId, userId }) => {
    
    const specificContact = await getContactById({ contactId, userId })
    return specificContact;
}

const updateContactService = async ({ name, phone, email, userId, contactId }) => {
    const updatespecificContact =await updateContact({name,phone,email,userId,contactId})
     return updatespecificContact
}

export {
    getContactsByUserId,
    getCreateContact,
    getSpecificContact,
    updateContactService
}