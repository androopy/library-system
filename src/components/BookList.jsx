import React from "react";
import BookCard from "./BookCard";

function BookList({ books, onDelete }) {
  if (books.length === 0) {
    return <p>No books in your library.</p>;
  }
  return (
    <div className="book-list">
      {books.map((book, i) => (
        <BookCard
          key={book.id}
          book={book}
          onDelete={() => onDelete(book.id)}
        />
      ))}
    </div>
  );
}

export default BookList;
