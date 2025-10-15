import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { RuAuthor } from "./ru_authors"; // Asumo que tienes un modelo Author

export interface RuNewsI {
  id?: number;
  abstract: string;
  contentNews: string;
  authorId: number;
  status: "ACTIVE" | "INACTIVE"; // Agregado campo status
}

export class RuNews extends Model {
  public id!: number;
  public abstract!: string;
  public contentNews!: string;
  public authorId!: number;
  public status!: "ACTIVE" | "INACTIVE"; // Agregado campo status
}

RuNews.init(
  {
    abstract: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Abstract cannot be empty" },
      },
    },
    contentNews: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Content cannot be empty" },
      },
    },
    authorId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Author ID cannot be empty" },
      },
    },
    status: {
      type: DataTypes.ENUM("ACTIVE", "INACTIVE"), // Definición de los posibles valores para el campo status
      defaultValue: "ACTIVE", // Valor por defecto
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "RuNews",
    tableName: "ru_news",
    timestamps: false,
  }
);

// Relación entre RuNews y RuAuthor
RuNews.belongsTo(RuAuthor, {
  foreignKey: "authorId",  
  targetKey: "id",         
});

RuAuthor.hasMany(RuNews, {
  foreignKey: "authorId",  
  sourceKey: "id",         
});
