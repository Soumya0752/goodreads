import { useState } from "react";

// Shows the book cover.
// If imageUrl is a real link (starts with http) we show the image.
// If the link is missing or broken, we draw a colourful placeholder
// cover with the book title on it instead.
function BookCover({ book }) {
  // becomes true when the browser could not load the image
  const [imageFailed, setImageFailed] = useState(false);

  const hasRealImage = book.imageUrl && book.imageUrl.startsWith("http");

  if (hasRealImage && !imageFailed) {
    return (
      <img
        className="cover"
        src={book.imageUrl}
        alt={book.name}
        onError={() => setImageFailed(true)}
      />
    );
  }

  // book.id % 6 gives a number from 0 to 5, so each book gets one of 6 colours
  const colorClass = "cover-color-" + (book.id % 6);

  return (
    <div className={"cover cover-placeholder " + colorClass}>
      <span className="cover-title">{book.name}</span>
    </div>
  );
}

export default BookCover;
