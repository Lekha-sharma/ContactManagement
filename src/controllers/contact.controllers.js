import { updateContactService,getContactsByUserId, getCreateContact , getSpecificContact, deleteContactService} from "../services/contacts.service.js"

const getContactsController = async (req, res) => {
    
    const userId = req.user?.id;
    const contacts = await getContactsByUserId(userId)

    return res.status(200).json({
        success: true,
        contacts,
        message: "contacts feched successfully"
    });


    
}

const createContactController = async (req, res) => {
    const userId = req.user.id
    const { phone, name, email } = req.body
    const contact = {userId,phone,name,email}
    const createContact = await getCreateContact( contact )
    
    return res.status(200).json({
        success: true,
        message: "contact created successfully",
        createContact
    })
};


const getSpecificContactController = async (req, res) => {
    const contactId = req.params.contactId
    const userId = req.user.id

    const specificContact = {
        contactId,
        userId
    }

    const contact = await getSpecificContact(specificContact)

    return res.status(200).json({
        success: true,
        message: "you got the contact successfully",
        contact
    })
};

const updateContactController = async (req, res) => {
    const fields = Object.keys(req.body)
   
    const userId = req.user.id
    const contactId = req.params.contactId
 
    const allowedField = ["name", "phone", "email"]
    const isValid = fields.every(field => allowedField.includes(field))

    if (!isValid || fields.length === 0) {
        return res.status(400).json({
            success: false,
            message: "valid fields are required"
        })
    }

       const update = {
       ...req.body,
        userId,
        contactId
    };
    const updatingContact = await updateContactService(update)

    if (!updatingContact) {
        return res.status(404).json({
            success: false,
            message: "contact not found"
        })
    }
    return res.status(200).json({
        success: true,
        updatingContact,
        message: "contact updated succefully"
    });

};

const deleteContactController = async (req, res) => {
    const userId = req.user.id
    const contactId = req.params.contactId


    const deletedContact = await deleteContactService({userId, contactId})
    if (!deletedContact) {
    return res.status(404).json({
        success: false,
        message: "Contact not found"
    })
}    
    return res.status(200).json({
        success: true,
        message: "contact deleted successfully",
        deletedContact
    })
    
}

export {
    getContactsController
    , createContactController
    , getSpecificContactController
    , updateContactController
    ,deleteContactController
}