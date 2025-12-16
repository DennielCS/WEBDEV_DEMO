const { orm } = require("../db");
const { DataTypes } = require("sequelize");

// Friends schema:
// username (PK, text)
// password (text, not null)
// firstName (text, not null)
// lastName (text, not null)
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


