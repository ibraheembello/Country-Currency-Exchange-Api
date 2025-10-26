const express = require('express');
const router = express.Router();
const countryController = require('../controllers/countryController');

router.post('/countries/refresh', countryController.refresh.bind(countryController));
router.get('/countries/image', countryController.getImage.bind(countryController));
router.get('/countries/:name', countryController.getByName.bind(countryController));
router.get('/countries', countryController.getAll.bind(countryController));
router.delete('/countries/:name', countryController.delete.bind(countryController));
router.get('/status', countryController.getStatus.bind(countryController));

module.exports = router;