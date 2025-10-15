import { RuNews } from "../models/ru_news";
import { RuAuthor } from "../models/ru_authors";
import { faker } from "@faker-js/faker";

async function createFakeData() {
  // Crear autores falsos
  for (let i = 0; i < 20; i++) {
    await RuAuthor.create({
      name: faker.person.fullName(), // Genera un nombre falso para el autor
      status: faker.helpers.arrayElement(["ACTIVE", "INACTIVE"]), // Genera status aleatorio
    });
  }

  // Crear noticias falsas
  const authors = await RuAuthor.findAll();
  for (let i = 0; i < 50; i++) {
    await RuNews.create({
      abstract: faker.lorem.sentence(), // Genera un abstract falso para la noticia
      contentNews: faker.lorem.paragraphs(3), // Genera un contenido de noticia falso
      authorId: authors.length > 0
        ? authors[faker.number.int({ min: 0, max: authors.length - 1 })]?.id
        : null, // Asocia un autor aleatorio a la noticia
      status: faker.helpers.arrayElement(["ACTIVE", "INACTIVE"]), // Genera status aleatorio
    });
  }
}

createFakeData()
  .then(() => {
    console.log("Datos falsos creados exitosamente");
  })
  .catch((error) => {
    console.error("Error al crear datos falsos:", error);
  });
