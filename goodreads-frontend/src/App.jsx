import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { isLoggedIn } from "./auth";

import Navbar from "./components/Navbar";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

import BooksPage from "./pages/BooksPage";
import BookDetailsPage from "./pages/BookDetailsPage";
import BookFormPage from "./pages/BookFormPage";
import ReadBookPage from "./pages/ReadBookPage";

import AuthorsPage from "./pages/AuthorsPage";
import AuthorDetailsPage from "./pages/AuthorDetailsPage";
import AuthorFormPage from "./pages/AuthorFormPage";

import PublishersPage from "./pages/PublishersPage";
import PublisherDetailsPage from "./pages/PublisherDetailsPage";
import PublisherFormPage from "./pages/PublisherFormPage";

import NotFoundPage from "./pages/NotFoundPage";

// Wraps a page that needs a logged-in user.
// If there is no token, the user is sent to the login page instead.
function PrivatePage({ children }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main className="container">
        <Routes>
          {/* Open pages */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Books */}
          <Route path="/" element={<Navigate to="/books" />} />
          <Route path="/books" element={<PrivatePage><BooksPage /></PrivatePage>} />
          <Route path="/books/new" element={<PrivatePage><BookFormPage /></PrivatePage>} />
          <Route path="/books/:id" element={<PrivatePage><BookDetailsPage /></PrivatePage>} />
          <Route path="/books/:id/edit" element={<PrivatePage><BookFormPage /></PrivatePage>} />
          <Route path="/books/:id/read" element={<PrivatePage><ReadBookPage /></PrivatePage>} />

          {/* Authors */}
          <Route path="/authors" element={<PrivatePage><AuthorsPage /></PrivatePage>} />
          <Route path="/authors/new" element={<PrivatePage><AuthorFormPage /></PrivatePage>} />
          <Route path="/authors/:id" element={<PrivatePage><AuthorDetailsPage /></PrivatePage>} />
          <Route path="/authors/:id/edit" element={<PrivatePage><AuthorFormPage /></PrivatePage>} />

          {/* Publishers */}
          <Route path="/publishers" element={<PrivatePage><PublishersPage /></PrivatePage>} />
          <Route path="/publishers/new" element={<PrivatePage><PublisherFormPage /></PrivatePage>} />
          <Route path="/publishers/:id" element={<PrivatePage><PublisherDetailsPage /></PrivatePage>} />
          <Route path="/publishers/:id/edit" element={<PrivatePage><PublisherFormPage /></PrivatePage>} />

          {/* Anything else */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
