const express = require('express');
const router = express.Router();
const auth=require("../middleware/auth")
const authblack=require("../middleware/authBlacklist")
const { getProducts, addProduct ,updateProduct, deleteProduct} = require('../controllers/productcontroller');
router.get('/products',auth,authblack,getProducts)
router.post('/products',auth,authblack,addProduct)
router.put('/products/:id',auth,authblack,updateProduct)
router.delete('/products/:id',auth,authblack,deleteProduct)

module.exports=router;