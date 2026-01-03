CREATE TABLE book_note (
	id SERIAL PRIMARY KEY,
	isbn VARCHAR(30),
	title VARCHAR(200),
	author VARCHAR(200),
	date_read DATE,
	rating INTEGER CHECK(rating > 0 AND rating <=10),
	review TEXT,
	date_created TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)