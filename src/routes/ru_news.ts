import { Router, Application } from "express";
import { RuNewsController } from "../controllers/ru_news.controller";
import { authMiddleware } from "../middleware/auth";

export class RuNewsRoutes {
  public ruNewsController: RuNewsController = new RuNewsController();

  public routes(app: Application): void {
    // ================== RUTAS SIN AUTENTICACIÓN ==================
    app.route("/api/news/public")
      .get(this.ruNewsController.getAllNews)
      .post(this.ruNewsController.createNews);

    app.route("/api/news/public/:id")
      .get(this.ruNewsController.getNewsById)
      .patch(this.ruNewsController.updateNews)
      .delete(this.ruNewsController.deleteNews);

    app.route("/api/news/public/:id/logic")
      .delete(this.ruNewsController.deleteNewsAdv);

    // ================== RUTAS CON AUTENTICACIÓN ==================
    app.route("/api/news")
      .get(authMiddleware, this.ruNewsController.getAllNews)
      .post(authMiddleware, this.ruNewsController.createNews);

    app.route("/api/news/:id")
      .get(authMiddleware, this.ruNewsController.getNewsById)
      .patch(authMiddleware, this.ruNewsController.updateNews)
      .delete(authMiddleware, this.ruNewsController.deleteNews);

    app.route("/api/news/:id/logic")
      .delete(authMiddleware, this.ruNewsController.deleteNewsAdv);
  }
}
