import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";

export interface RuAuthorI {
  id?: number;
  name: string;
  status: "ACTIVE" | "INACTIVE"; // Agregado campo status
}

export class RuAuthor extends Model {
  public id!: number;
  public name!: string;
  public status!: "ACTIVE" | "INACTIVE"; // Agregado campo status
}

RuAuthor.init(
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Name cannot be empty" },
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
    modelName: "RuAuthor",
    tableName: "ru_authors",
    timestamps: false,
  }
);
