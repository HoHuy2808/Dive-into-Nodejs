const express = require('express');
const {getCustomers, addCustomer, updateCustomer, deleteCustomer} = require('../controller/customer.controller');

const router = express.Router();


router.get('/listAllCustomers', getCustomers);
router.post('/addCustomer', addCustomer);
router.put('/updateCustomer/:customer_id', updateCustomer);
router.delete('/deleteCustomer/:customer_id', deleteCustomer);

module.exports = router;