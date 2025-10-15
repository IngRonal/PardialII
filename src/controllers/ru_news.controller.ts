import { Request, Response } from "express";
import { RuNews, RuNewsI } from "../models/ru_news";
import { RuAuthor } from "../models/ru_authors";

export class RuNewsController {
  // Get all news with their authors, optionally filter by status
  public async getAllNews(req: Request, res: Response) {
    const { status } = req.query; // Obtener el parámetro de query "status" para filtrar
    try {
      const news = status
        ? await RuNews.findAll({
            where: { status },  // Filtrar por status si se pasa como query
            include: RuAuthor,  // Incluir autor relacionado
          })
        : await RuNews.findAll({
            include: RuAuthor,  // Incluir autor relacionado
          });

      res.status(200).json({ news });
    } catch (error) {
      res.status(500).json({ error: "Error fetching news" });
    }
  }

  // Get a news article by ID
  public async getNewsById(req: Request, res: Response) {
    try {
      const { id: pk } = req.params;
      const news = await RuNews.findOne({
        where: { id: pk },
        include: RuAuthor,  // Incluir autor relacionado
      });

      if (news) {
        res.status(200).json({ news });
      } else {
        res.status(404).json({ error: "News not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error fetching news" });
    }
  }

  // Create a new news article
  public async createNews(req: Request, res: Response) {
    const { abstract, contentNews, authorId, status = "ACTIVE" } = req.body;  // `status` con valor por defecto "ACTIVE"
    try {
      let body: RuNewsI = {
        abstract,
        contentNews,
        authorId,
        status,  // Incluir el status al crear
      };

      const newNews = await RuNews.create({ ...body });
      res.status(201).json(newNews);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Update a news article
  public async updateNews(req: Request, res: Response) {
    const { id: pk } = req.params;
    const { abstract, contentNews, authorId, status } = req.body;  // Ahora también se puede actualizar el status
    try {
      let body: RuNewsI = {
        abstract,
        contentNews,
        authorId,
        status,  // Actualizar el status
      };

      const newsExist = await RuNews.findOne({
        where: { id: pk },
      });

      if (newsExist) {
        await newsExist.update(body);
        res.status(200).json(newsExist);
      } else {
        res.status(404).json({ error: "News not found" });
      }
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Delete a news article physically
  public async deleteNews(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const newsToDelete = await RuNews.findByPk(id);

      if (newsToDelete) {
        await newsToDelete.destroy();
        res.status(200).json({ message: "News deleted successfully" });
      } else {
        res.status(404).json({ error: "News not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error deleting news" });
    }
  }

  // Delete a news article logically (mark it as inactive)
  public async deleteNewsAdv(req: Request, res: Response) {
    try {
      const { id: pk } = req.params;
      const newsToUpdate = await RuNews.findOne({
        where: { id: pk },
      });

      if (newsToUpdate) {
        // Aquí se marca la noticia como "INACTIVE" en lugar de eliminarla físicamente
        await newsToUpdate.update({ status: "INACTIVE" });
        res.status(200).json({ message: "News marked as inactive" });
      } else {
        res.status(404).json({ error: "News not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error marking news as inactive" });
    }
  }
}
