const config = require('../config/db');
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGODB_URI || config.connectionString);

module.exports = {
    User: require('../models/user.model'),
    Document:require('../models/document.model'),
    Role:require('../models/role.model')
};