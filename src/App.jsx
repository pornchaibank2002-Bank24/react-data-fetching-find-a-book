import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [searchText, setSearchText] = useState("");
  const [books, setBooks] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const query = searchText.trim();
    if (!query) {
      setBooks([]);
      setErrorMsg("");
      return;
    }

    const controller = new AbortController();

    const timerId = setTimeout(async () => {
      try {
        setErrorMsg("");
        const response = await axios.get(
          `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`,
          { signal: controller.signal }
        );
        setBooks(response.data.docs || []);
      } catch (error) {
        if (axios.isCancel(error)) return;

        if (error.response?.status === 429) {
          setErrorMsg("ส่งคำขอถี่เกินไป กรุณารอสักครู่แล้วลองใหม่อีกครั้ง");
        } else {
          setErrorMsg("เกิดข้อผิดพลาดในการค้นหาข้อมูล");
        }
        console.error("Error fetching books:", error);
      }
    }, 500);

    return () => {
      clearTimeout(timerId);
      controller.abort();
    };
  }, [searchText]);

  return (
    <div className="App">
      <h1>Find a Book</h1>
      <input
        type="text"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        placeholder="Search books..."
      />
      {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}
      <ul>
        {books.map((book) => (
          <li key={book.key}>{book.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;