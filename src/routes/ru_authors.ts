import { Router, Application } from "express";
import { RuAuthorController } from "../controllers/ru_authors.controller";
import { authMiddleware } from "../middleware/auth";

export class RuAuthorRoutes {
  public ruAuthorController: RuAuthorController = new RuAuthorController();

  public routes(app: Application): void {
    // ================== RUTAS SIN AUTENTICACIÓN ==================
    app.route("/api/authors/public")
      .get(this.ruAuthorController.getAllAuthors)
      .post(this.ruAuthorController.createAuthor);

    app.route("/api/authors/public/:id")
      .get(this.ruAuthorController.getAuthorById)
      .patch(this.ruAuthorController.updateAuthor)
      .delete(this.ruAuthorController.deleteAuthor);

    // ================== RUTAS CON AUTENTICACIÓN ==================
    app.route("/api/authors")
      .get(authMiddleware, this.ruAuthorController.getAllAuthors)
      .post(authMiddleware, this.ruAuthorController.createAuthor);

    app.route("/api/authors/:id")
      .get(authMiddleware, this.ruAuthorController.getAuthorById)
  }
}
