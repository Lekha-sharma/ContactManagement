import { searchContact } from "../repositories/contacts.repo.js";
import { updateContactService,getContactsByUserId, getCreateContact , getSpecificContact, deleteContactService, deleteBulkContactsService, blockContactService, searchContactService, filterContactService, setLimitService} from "../services/contacts.service.js"

const getContactsController = async (req, res) => {
    
    const userId = req.user?.id;
    const contacts = await getContactsByUserId(userId)

    if (!contacts) {
        res.status(404).json({
            success: false,
            message: "no contacts found"
        })
    }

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

    if (!contact) {
        res.status(404).json({
            success: false,
            message: "contact not found"
        })
    }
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


    const deletedContact = await deleteContactService({ userId, contactId })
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
    
};

const deleteBulkContactsController = async (req, res) => {

    const userId = req.user.id
    const { contactIds } = req.body

    if (!Array.isArray(contactIds) || contactIds.length === 0) {
        return res.status(400).json({
            success: false,
            message: "Contact IDs must be a non-empty array"
        })
    }

    const deletedBulkContacts = await deleteBulkContactsService({
        userId,
        contactIds
    })
    console.log("Logged-in user ID:", userId)
    console.log("Requested contact IDs:", contactIds)
    console.log("Deleted contacts:", deletedBulkContacts)
    console.log("Deleted count:", deletedBulkContacts.length)

   return res.status(200).json({
    success: true,
    message: "Contacts deleted successfully",
    deletedCount: deletedBulkContacts.length,
    deletedContacts: deletedBulkContacts
})
}

const blockContactController = async (req, res) => {
    const userId = req.user.id
    const contactId = req.params.contactId
    const { isBlocked } = req.body
    if (typeof isBlocked !== "boolean") {
        return res.status(400).json({
            success: false,
            message: "isBoolean should be a boolean value"
        })
    }

    const blockedContact = await blockContactService({ userId, contactId, isBlocked })
       if (!blockedContact) {
        return res.status(404).json({
            success: false,
            message: "Contact not found"
        })
    }
    return res.status(200).json({
        success: true,
        message: "contact blocked successfully",
        blockedContact  
    });

};

const searchController = async (req, res) => {
    const userId = req.user.id
    const searchTerm = req.query.query

    if (typeof searchTerm !== "string" || searchTerm.trim() === "") {
    return res.status(400).json({
        success: false,
        message: "Search term is required"
    })
}
    const searchedContact = await searchContactService({ searchTerm, userId })

   
    
    return res.status(200).json({
        success: true,
        message: "contact found successfully",
        searchedContact
    });
};

const filterController = async (req, res) => {
    const userId = req.user.id
    const isBlocked = req.query.isBlocked
if (isBlocked !== "true" && isBlocked !== "false") {
    return res.status(400).json({
        success: false,
        message: "isBlocked must be true or false"
    })
    }
    const blockedStatus = isBlocked === "true"
    const filteredContact = await filterContactService({ isBlocked: blockedStatus, userId })
    
    return res.status(200).json({
        success: true,
        message: "contacts filtered successfully",
        filteredContact
    });



}

const limitController = async (req, res) => {
    const userId = req.user.id
    const pageLimit = Number(req.query.page)
    const Contactlimit = Number(req.query.limit)


    const sortBy = req.query.sortBy || "created_at"
    const orderBy = (req.query.orderBy ||"DESC").toUpperCase()
    if (Contactlimit <= 0 ||
        pageLimit <= 0 ||
        !Number.isInteger(pageLimit) ||
        !Number.isInteger(Contactlimit) ||
        Contactlimit > 100
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid page or limit"
        })
    }

    const allowedColumns = ["name", "email", "created_at"]
    const allowedOrders = ["ASC", "DESC"]
    
    if (!allowedColumns.includes(sortBy) ||
         !allowedOrders.includes(orderBy)
    ) {
          return res.status(400).json({
            success: false,
            message: "Invalid sorting column or order"
        })
}
    
    const offset = (pageLimit - 1) * Contactlimit

    const limitContact = await setLimitService({
        userId,
        limit: Contactlimit,
        offset,
        sortBy,
        orderBy
    })
    return res.status(200).json({
        success: true,
        message: "successfully got the page limit",
        limitContact
    })

}

export {
    getContactsController
    , createContactController
    , getSpecificContactController
    , updateContactController
    , deleteContactController
    , deleteBulkContactsController
    , blockContactController
    , searchController
    , filterController
    ,limitController
}