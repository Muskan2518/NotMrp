const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getContacts, getContactById ,addContact, updateContact, deleteContact} = require('../controllers/contactcontroller');
const authblack=require('../middleware/authBlacklist')
// GET all contacts
router.get('/contacts', auth,authblack, getContacts);

// GET a single contact by ID
router.get('/contacts/:id', auth, authblack,getContactById);

router.post('/contacts', auth, authblack,addContact);

// PUT to update a contact by ID
router.put('/contacts/:id', auth,authblack, updateContact);

// DELETE a contact by ID
router.delete('/contacts/:id', auth,authblack, deleteContact);


module.exports = router;