import React from "react";

function BookCard({ book, onDelete }) {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
}

export default BookCard;
