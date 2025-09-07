const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authblack=require("../middleware/authBlacklist")
const {getTransactionsReport, getInventoryReport}=require("../controllers/reportcontroller")
router.get("/reports/inventory",auth,authblack,getInventoryReport)
router.get("/reports/transactions",auth,authblack,getTransactionsReport)
module.exports=router;