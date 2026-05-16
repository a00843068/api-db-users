const express = require('express');
const router = express.Router();
const mainController = require('../controllers/mainController');

router.get('/', mainController.getHome);
router.get('/marco', mainController.getMarco);
router.get('/ping', mainController.getPing);

module.exports = router;