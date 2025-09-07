const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authblack=require("../middleware/authBlacklist")
const { recordTransaction, getTransactions} = require('../controllers/transactioncontroller');
router.get("/transactions",auth,authblack,getTransactions)
router.post("/transactions",auth,authblack,recordTransaction)
module.exports=router;