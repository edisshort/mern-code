import axios from "axios";
import { useEffect, useState } from "react";

function App() {

  // LOGIN

  const [loginData, setLoginData] = useState({
    username:"",
    password:""
  });

  // BOOK

  const [bookData, setBookData] = useState({
    title:"",
    author:""
  });

  // ISSUE

  const [issueData, setIssueData] = useState({
    studentName:"",
    bookName:"",
    returnDate:""
  });

  const [books, setBooks] = useState([]);
  const [issues, setIssues] = useState([]);


  useEffect(() => {

    getBooks();
    getIssues();

  }, []);


  // LOGIN

  const login = async () => {

    const res = await axios.post(
      "http://localhost:5000/login",
      loginData
    );

    alert(res.data.message);
  };


  // GET BOOKS

  const getBooks = async () => {

    const res = await axios.get(
      "http://localhost:5000/books"
    );

    setBooks(res.data);
  };


  // ADD BOOK

  const addBook = async () => {

    await axios.post(
      "http://localhost:5000/books",
      bookData
    );

    alert("Book Added");

    getBooks();
  };


  // UPDATE BOOK

  const updateBook = async (id) => {

    await axios.put(
      `http://localhost:5000/books/${id}`,
      {
        title:"Updated Book",
        author:"Updated Author"
      }
    );

    alert("Book Updated");

    getBooks();
  };


  // GET ISSUES

  const getIssues = async () => {

    const res = await axios.get(
      "http://localhost:5000/issue"
    );

    setIssues(res.data);
  };


  // ISSUE BOOK

  const issueBook = async () => {

    await axios.post(
      "http://localhost:5000/issue",
      issueData
    );

    alert("Book Issued");

    getIssues();
  };


  return (

    <div
    style={{
      padding:"20px",
      backgroundColor:"#e0f2fe",
      minHeight:"100vh"
    }}
    >

      <h1>Library Management System</h1>

      {/* LOGIN */}

      <h2>Login</h2>

      <input
      placeholder="Username"
      onChange={(e)=>setLoginData({
        ...loginData,
        username:e.target.value
      })}
      />

      <br /><br />

      <input
      type="password"
      placeholder="Password"
      onChange={(e)=>setLoginData({
        ...loginData,
        password:e.target.value
      })}
      />

      <br /><br />

      <button onClick={login}>
        Login
      </button>

      <hr />


      {/* BOOKS */}

      <h2>Add Books</h2>

      <input
      placeholder="Book Title"
      onChange={(e)=>setBookData({
        ...bookData,
        title:e.target.value
      })}
      />

      <br /><br />

      <input
      placeholder="Author"
      onChange={(e)=>setBookData({
        ...bookData,
        author:e.target.value
      })}
      />

      <br /><br />

      <button onClick={addBook}>
        Add Book
      </button>

      <hr />

      <h2>Book List</h2>

      {
        books.map((book) => (

          <div key={book._id}>

            <h3>{book.title}</h3>

            <p>{book.author}</p>

            <button onClick={() => updateBook(book._id)}>
              Update
            </button>

            <hr />

          </div>
        ))
      }


      {/* ISSUE BOOK */}

      <h2>Issue Book</h2>

      <input
      placeholder="Student Name"
      onChange={(e)=>setIssueData({
        ...issueData,
        studentName:e.target.value
      })}
      />

      <br /><br />

      <input
      placeholder="Book Name"
      onChange={(e)=>setIssueData({
        ...issueData,
        bookName:e.target.value
      })}
      />

      <br /><br />

      <input
      type="date"
      onChange={(e)=>setIssueData({
        ...issueData,
        returnDate:e.target.value
      })}
      />

      <br /><br />

      <button onClick={issueBook}>
        Issue Book
      </button>

      <hr />

      <h2>Issued Books</h2>

      {
        issues.map((item) => (

          <div key={item._id}>

            <h3>{item.studentName}</h3>

            <p>{item.bookName}</p>

            <p>Return Date: {item.returnDate}</p>

            <hr />

          </div>
        ))
      }

    </div>
  );
}

export default App;