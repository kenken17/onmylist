const { DataTypes, Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Template extends Model {
    static associate(models) {
      this.hasMany(models.List, { foreignKey: 'templateId' });
    }
  }

  const Template = sequelize.define('Template', {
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
    schema: {
      type: DataTypes.JSON,
      allowNull: false
    },
    isPublic: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    creatorId: {
      type: DataTypes.INTEGER,
      allowNull: true
    }
  }, {
    modelName: 'Template',
    tableName: 'templates'
  });

  return Template;
};