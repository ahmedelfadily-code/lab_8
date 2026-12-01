const express = require('express');
const app = express();
app.use(express.json());

let books = [
    {
        id : 1,
        title : "clean code",
        author : "robert c. martin",
        year : 2008,
        available : true
        
    }
];
app.get('/books', (req, res) => {
    res.json(books);
});

app.get('/books/:id', (req, res) => {
    const id = Number(req.params.id);
    const book = books.find(b => b.id === id);
    if (!book) {
        return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
});

app.post('/books', (req, res) => {
    const { title, author, year } = req.body;
    if (!title || !author ) {
        return res.status(400).json({ message: 'Title and author are required' });
    }
    const id = books.length === 0 ? 1 : Math.max(...books.map(b => b.id)) + 1;
    const newBook = { id, title, author, year, available: true };
    books.push(newBook);
    res.status(201).json(newBook);
});

app.delete ('/books/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = books.findIndex(b => b.id === id);
    if (index === -1) {
        return res.status(404).json({ message: 'Book not found' });
    }
    books.splice(index, 1);
    res.status(200).json({ message: 'Book deleted' });
});

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});
