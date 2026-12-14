import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const keyword = query.trim();
    if (!keyword) {
      setBooks([]);
      return;
    }

    let ignore = false;

    const timeoutId = setTimeout(() => {
      fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(keyword)}`
      )
        .then((response) => response.json())
        .then((data) => {
          if (!ignore) {
            setBooks(Array.isArray(data.items) ? data.items : []);
          }
        })
        .catch(() => {
          if (!ignore) {
            setBooks([]);
          }
        });
    }, 500);

    return () => {
      ignore = true;
      clearTimeout(timeoutId);
    };
  }, [query]);

  return (
    <div className="App">
      <h1>Find a Book</h1>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <ul>
        {books.map((book) => (
          <li key={book.id}>{book.volumeInfo?.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
