const { Sequelize } = require('sequelize');
const orm = new Sequelize({
    dialect: 'sqlite',
    storage: "./FriendsDB.db"
});

const connectDB = async () => {
    await orm.sync();
    await orm.authenticate();
    console.log("connected to friends DB");
};

module.exports = { orm, connectDB };
