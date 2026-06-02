const customerService = require('../service/customer.service');

const getCustomers = async (req, res) => {
    const customers = await customerService.getCustomers();
    res.json(customers)

};

const addCustomer = async (req, res) => {
    const {customer_id, client_id, name, chat_mode} = req.body;
    const customer = await customerService.addCustomer(
        customer_id, 
        client_id, 
        name, 
        chat_mode
    )
    res.json(customer)
}

const updateCustomer = async (req, res) => {
    const {customer_id} = req.params;
    const {client_id, name, chat_mode} = req.body;

    const customer = await customerService.updateCustomer(
        client_id,
        name,
        chat_mode,
        customer_id
    )
    res.json(customer)
}

const deleteCustomer = async (req, res) => {
    const {customer_id} = req.params;
    const customer = await customerService.deleteCustomer(
        customer_id
    )
    res.json(customer)
}

module.exports = {
  getCustomers,
  addCustomer,
  updateCustomer,
  deleteCustomer,
};