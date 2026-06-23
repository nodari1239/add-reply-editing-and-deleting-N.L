const express = require('express');
const router = express.Router();

router.get('/', function (req, res, next) {
    res.render('project', {title: 'Project Page'});
});

module.exports = router;