const { Sequelize } = require('sequelize');
const orm = new Sequelize({
    dialect: 'sqlite',
    // Updated DB file for friends feature
    storage: "./FriendsDB.db"
});

const connectDB = async () => {
    await orm.sync();
    await orm.authenticate();
    console.log("connected to friends DB");
};

module.exports = { orm, connectDB };
