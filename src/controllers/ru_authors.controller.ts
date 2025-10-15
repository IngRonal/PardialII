import { Request, Response } from "express";
import { RuAuthor } from "../models/ru_authors";

export class RuAuthorController {
  // Get all authors (Optional: filter by status)
  public async getAllAuthors(req: Request, res: Response) {
    const { status } = req.query; // Se obtiene el parámetro de query "status" para filtrar
    try {
      const authors = status 
        ? await RuAuthor.findAll({ where: { status } })  // Filtrar por status si se pasa como query
        : await RuAuthor.findAll();  // Obtener todos los autores si no se pasa el filtro

      res.status(200).json({ authors });
    } catch (error) {
      res.status(500).json({ error: "Error fetching authors" });
    }
  }

  // Get an author by ID
  public async getAuthorById(req: Request, res: Response) {
    try {
      const { id: pk } = req.params;
      const author = await RuAuthor.findByPk(pk);

      if (author) {
        res.status(200).json({ author });
      } else {
        res.status(404).json({ error: "Author not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error fetching author" });
    }
  }

  // Create a new author
  public async createAuthor(req: Request, res: Response) {
    const { name, status = "ACTIVE" } = req.body;  // Se establece "ACTIVE" como valor por defecto
    try {
      const newAuthor = await RuAuthor.create({ name, status });
      res.status(201).json(newAuthor);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Update an author
  public async updateAuthor(req: Request, res: Response) {
    const { id: pk } = req.params;
    const { name, status } = req.body;  // Ahora también se puede actualizar el status
    try {
      const authorExist = await RuAuthor.findByPk(pk);

      if (authorExist) {
        await authorExist.update({ name, status });
        res.status(200).json(authorExist);
      } else {
        res.status(404).json({ error: "Author not found" });
      }
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Delete an author physically
  public async deleteAuthor(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const authorToDelete = await RuAuthor.findByPk(id);

      if (authorToDelete) {
        await authorToDelete.destroy();
        res.status(200).json({ message: "Author deleted successfully" });
      } else {
        res.status(404).json({ error: "Author not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error deleting author" });
    }
  }

  // Delete an author logically (mark as INACTIVE)
  public async deleteAuthorAdv(req: Request, res: Response) {
    try {
      const { id: pk } = req.params;
      const authorToUpdate = await RuAuthor.findByPk(pk);

      if (authorToUpdate) {
        await authorToUpdate.update({ status: "INACTIVE" });
        res.status(200).json({ message: "Author marked as inactive" });
      } else {
        res.status(404).json({ error: "Author not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error marking author as inactive" });
    }
  }
}
