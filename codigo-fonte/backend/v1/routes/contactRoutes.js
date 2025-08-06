const express = require('express');
const {
  test,
  saveContact,
  getAllContacts,
  deleteContact
} = require('../controllers/contactController');  // importa a nova função deleteContact

const router = express.Router();

router.get('/test', test);
router.post('/saveContact', saveContact);
router.get('/getContacts', getAllContacts);
router.delete('/deleteContact/:id', deleteContact);  // nova rota para deletar contato

module.exports = router;
