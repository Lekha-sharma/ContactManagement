import express from "express"
import { verifyJwt } from "../middleware/auth.middleware.js"
import {
    deleteBulkContactsController,
    createContactController,
    deleteContactController,
    getContactsController,
    getSpecificContactController,
    updateContactController

}
    from "../controllers/contact.controllers.js"


const contactsRouter = express.Router()

contactsRouter.get("/contactsList", verifyJwt, getContactsController)

contactsRouter.post("/createContact", verifyJwt, createContactController)

contactsRouter.get("/:contactId", verifyJwt, getSpecificContactController)

contactsRouter.patch("/:contactId", verifyJwt, updateContactController)

contactsRouter.delete("/bulk", verifyJwt, deleteBulkContactsController)

contactsRouter.delete("/:contactId", verifyJwt, deleteContactController)


export default contactsRouter;