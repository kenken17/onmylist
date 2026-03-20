const { DataTypes, Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class List extends Model {
    static associate(models) {
      this.hasMany(models.Item, { foreignKey: 'listId' });
      this.belongsTo(models.Template, { foreignKey: 'templateId' });
    }
  }

  const List = sequelize.define('List', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    metadata: {
      type: DataTypes.JSON,
      defaultValue: {}
    },
    templateId: {
      type: DataTypes.INTEGER,
      allowNull: true
    }
  }, {
    modelName: 'List',
    tableName: 'lists'
  });

  return List;
};