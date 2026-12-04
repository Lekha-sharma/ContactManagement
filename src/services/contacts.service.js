import { findcontactsByUserId , createContact,getContactById, updateContact, deleteContact, deleteBulkContacts, blockContact, searchContact, filterContact, setLimitContact} from "../repositories/contacts.repo.js";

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

const updateContactService = async (update) => {
        const allowedField = ["name", "phone", "email"]

    // Extract only fields that are allowed to update
    const fields = Object.keys(update).filter(field =>
        allowedField.includes(field)
    )

    // Extract corresponding values
    const values = fields.map(field => update[field])

    const updatedContact = await updateContact({
        fields,
        values,
        userId: update.userId,
        contactId: update.contactId
    })
     return updatedContact
}

const deleteContactService = async ({ userId, contactId }) => {
    const getDeleteContact = await deleteContact({userId, contactId})
    return getDeleteContact;
}

const deleteBulkContactsService = async ({ userId, contactIds }) => {
    const bulkDelete = await deleteBulkContacts({ userId, contactIds })
    return bulkDelete;
}

const blockContactService = async ({ contactId, userId, isBlocked }) => {
    const block = await blockContact({ contactId, userId, isBlocked })
    return block;
}

const searchContactService = async ({ userId, searchTerm }) => {
    const search = await searchContact({ userId, searchTerm })
    return search;
}

const filterContactService = async ({ isBlocked, userId }) => {
    
    const filter = await filterContact({ isBlocked, userId })
    return filter;

}

const setLimitService = async ({ userId, limit, offset ,sortBy, orderBy}) => {
    const Contactlimit = await setLimitContact({ userId, limit, offset,sortBy, orderBy })
    return Contactlimit;
}

export {
    getContactsByUserId,
    getCreateContact,
    getSpecificContact,
    updateContactService,
    deleteContactService,
    deleteBulkContactsService,
    blockContactService,
    searchContactService,
    filterContactService,
    setLimitService
}