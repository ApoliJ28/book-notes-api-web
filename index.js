import express from 'express';
import bodyParser from 'body-parser';
import { Client } from 'pg';
import axios from 'axios';


const app = express();
const port = 3010;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

async function generateISBN(title) {
    var isbn_api = "";
    try {
        let result = await axios.get(`https://openlibrary.org/search.json`, {params: {
            q: title
        }});
        isbn_api = result.data.docs[0].ia[1].split("_")[1];

    } catch (err) {
        console.log('Error fetching books:', err);
    };

    return isbn_api;
}

const db = new Client({
    user: 'apoli',
    host: 'localhost',
    database: 'BookNotes',
    password: '',
    port: 5432
});

db.connect()
    .then(() => console.log('Connected to the database'))
    .catch(err => console.error('Database connection error', err.stack));

app.get('/', async (req, res) => {
    var books = [];
    try {
        const results = await db.query('select * from public.book_note order by date_read desc;');
        books = results.rows;
    } catch (err) {
        console.log('Error fetching books:', err);
    };

    res.render('index.ejs', { books });
});

app.get('/add', (req, res) => {

    return res.render('new_book.ejs');

});

app.post('/add', async (req, res) => {
    const { title, author, date_read, review , rating} = req.body;
    
    var isbn_api = await generateISBN(title);


    try {
        const insertQuery = 'INSERT INTO public.book_note (isbn, title, author, date_read, review, rating) VALUES ($1, $2, $3, $4, $5, $6)';
        await db.query(insertQuery, [isbn_api, title, author, date_read, review, rating]);
        return res.redirect('/');
    } catch (err) {
        console.log('Error adding book:', err);
    };
});

app.get('/edit/:id', async (req, res) => {
    const bookId = req.params.id;

    try {
        
        const result = await db.query('select * from public.book_note where id = $1', [bookId]);
    
        var book = result.rows[0];
    } catch (err) {
        console.log('Error fetching book:', err);
    };

    console.log(book, bookId);

    res.render('edit_book.ejs', { book });
});

app.post('/edit/:id', async (req, res) => {
    const bookId = req.params.id;
    const { title, author, date_read, review, rating } = req.body;
    var isbn_api = await generateISBN(title);
    try {
        const updateQuery = 'UPDATE public.book_note SET isbn = $1, title = $2, author = $3, date_read = $4, review = $5, rating = $6, date_updated = CURRENT_TIMESTAMP WHERE id = $7';
        await db.query(updateQuery, [isbn_api, title, author, date_read, review, rating, bookId]);
    } catch (err) {
        console.log('Error updating book:', err);
    };

    return res.redirect('/');
});

app.post('/delete/:id', async (req, res) => {
    const bookId = req.params.id;

    try {
        const deleteQuery = 'DELETE FROM public.book_note WHERE id = $1';
        await db.query(deleteQuery, [bookId]);
    } catch (err) {
        console.log('Error deleting book:', err);
    };

    return res.redirect('/');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});