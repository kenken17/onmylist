const { DataTypes, Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Item extends Model {
    static associate(models) {
      this.belongsTo(models.List, { foreignKey: 'listId' });
    }
  }

  const Item = sequelize.define('Item', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    value: {
      type: DataTypes.JSON,
      allowNull: false
    },
    properties: {
      type: DataTypes.JSON,
      defaultValue: {}
    },
    listId: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    modelName: 'Item',
    tableName: 'items'
  });

  return Item;
};