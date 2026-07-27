const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());


let books = [
  { id: 1, title: "1984", author: "George Orwell", year: 1949 },
  { id: 2, title: "El Principito", author: "Antoine de Saint-Exupéry", year: 1943 },
  { id: 3, title: "Cien Años de Soledad", author: "Gabriel García Márquez", year: 1967 }
];

let nextId = 4;


app.get('/books', (req, res) => {
  res.json({
    success: true,
    data: books,
    total: books.length
  });
});


app.post('/books', (req, res) => {
  const { title, author, year } = req.body;

  if (!title || !author || !year) {
    return res.status(400).json({
      success: false,
      error: 'Faltan campos: title, author, year'
    });
  }

  const newBook = {
    id: nextId++,
    title: title.trim(),
    author: author.trim(),
    year: parseInt(year)
  };

  books.push(newBook);
  res.status(201).json({
    success: true,
    data: newBook,
    message: 'Libro creado'
  });
});


app.put('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, author, year } = req.body;

  const bookIndex = books.findIndex(book => book.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({
      success: false,
      error: `Libro ID ${id} no encontrado`
    });
  }

  if (title) books[bookIndex].title = title.trim();
  if (author) books[bookIndex].author = author.trim();
  if (year) books[bookIndex].year = parseInt(year);

  res.json({
    success: true,
    data: books[bookIndex],
    message: 'Libro actualizado'
  });
});

app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const bookIndex = books.findIndex(book => book.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({
      success: false,
      error: `Libro ID ${id} no encontrado`
    });
  }

  const deletedBook = books.splice(bookIndex, 1)[0];
  res.json({
    success: true,
    data: deletedBook,
    message: 'Libro eliminado'
  });
});


app.get('/', (req, res) => {
  res.json({
    message: 'API de Libros funcionando 🚀',
    endpoints: {
      'GET /books': 'Listar todos',
      'POST /books': 'Crear libro',
      'PUT /books/:id': 'Actualizar libro',
      'DELETE /books/:id': 'Eliminar libro'
    }
  });
});


app.listen(PORT, () => {
  console.log(`📚 Servidor corriendo en http://localhost:${PORT}`);
});