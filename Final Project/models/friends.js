const { orm } = require("../db");
const { DataTypes } = require("sequelize");

const Friend = orm.define("friends", {
    username: {
        type: DataTypes.TEXT,
        primaryKey: true,
        allowNull: false
    },
    password: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    firstName: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    lastName: {
        type: DataTypes.TEXT,
        allowNull: false
    }
});

module.exports = Friend;