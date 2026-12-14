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
        `https://openlibrary.org/search.json?q=${encodeURIComponent(keyword)}`
      )
        .then((response) => response.json())
        .then((data) => {
          if (!ignore) {
            setBooks(Array.isArray(data.docs) ? data.docs : []);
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
          <li key={book.key}>{book.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
