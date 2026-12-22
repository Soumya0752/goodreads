import { getToken } from "./auth";

// The address where the Spring Boot backend is running
export const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

// One helper used by every API call.
// - converts the body object to JSON
// - turns an error response into a readable error message
async function request(path, method = "GET", body = null) {
  const headers = { "Content-Type": "application/json" };

  // Logged in? Send the token, so the backend knows who is asking
  const token = getToken();
  if (token) {
    headers["Authorization"] = "Bearer " + token;
  }

  const options = { method: method, headers: headers };
  if (body !== null) {
    options.body = JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(BASE_URL + path, options);
  } catch (networkError) {
    // No answer at all: the backend is stopped, or CORS blocked the request
    throw new Error("Cannot reach the server. Is the backend running on port 8080?");
  }

  // DELETE returns "204 No Content", so there is nothing to read
  if (response.status === 204) {
    return null;
  }

  // JSON answers become objects. Plain text, like "User registered successfully", stays text.
  const text = await response.text();
  let data;
  try { data = JSON.parse(text); } catch (notJson) { data = text; }

  // fetch does not throw for 409 or 500, so we check the status ourselves
  if (!response.ok) {
    let message = "Something went wrong (status " + response.status + ")";

    // Our backend refuses with 403 and an empty body. Many backends use 401.
    if (response.status === 401 || response.status === 403) {
      message = "Not allowed. Your login may have expired or you need an ADMIN account. Please logout and login again.";
    } else if (data && data.message) {
      message = data.message;
    }

    throw new Error(message);
  }
  return data;
}

export function register(username, password, role) {
  return request("/auth/register", "POST", { username, password, role });
}

export async function login(username, password) {
  try {
    // Returns { token: "..." }
    return await request("/auth/login", "POST", { username, password });
  } catch (error) {
    // A wrong password gives 403 from the backend
    if (error.message.startsWith("Not allowed")) {
      throw new Error("Wrong username or password");
    }
    throw error;
  }
}

// POST /auth/logout: the backend remembers this token as "logged out",
// so it cannot be used again even before it expires
export function logout() {
  return request("/auth/logout", "POST");
}

// GET /books?page=...&size=...&search_q=...
// The backend answers with one page of books: { content, totalPages, totalElements, ... }
export function getBooks(searchText, page, size) {
  let path = "/books?page=" + page + "&size=" + size;
  if (searchText) {
    // lowercase, so "HARRY" and "harry" search the same way
    path = path + "&search_q=" + encodeURIComponent(searchText.toLowerCase());
  }
  return request(path);
}

// GET /books/{id}: one book, with its publisher, authors and bookContent
export function getBookById(bookId) {
  return request("/books/" + bookId);
}

export function getBookPublisher(bookId) {
  return request("/books/" + bookId + "/publisher");
}

export function getBookAuthors(bookId) {
  return request("/books/" + bookId + "/authors");
}

// book looks like: { name, imageUrl, description, bookContent, publisher: { publisherId }, authors: [{ authorId }] }
export function addBook(book) {
  return request("/books", "POST", book);
}

export function updateBook(bookId, book) {
  return request("/books/" + bookId, "PUT", book);
}

export function deleteBook(bookId) {
  return request("/books/" + bookId, "DELETE");
}

// ======================= AUTHORS =======================
export function getAuthors() {
  return request("/authors");
}

export function getAuthorById(authorId) {
  return request("/authors/" + authorId);
}

export function getAuthorBooks(authorId) {
  return request("/authors/" + authorId + "/books");
}

// author looks like: { authorName, books: [{ id }] }
export function addAuthor(author) {
  return request("/authors", "POST", author);
}

export function updateAuthor(authorId, author) {
  return request("/authors/" + authorId, "PUT", author);
}

export function deleteAuthor(authorId) {
  return request("/authors/" + authorId, "DELETE");
}

// ======================= PUBLISHERS =======================
export function getPublishers() {
  return request("/publishers");
}

export function deletePublisher(publisherId) {
  return request("/publishers/" + publisherId, "DELETE");
}

export function getPublisherById(publisherId) {
  return request("/publishers/" + publisherId);
}

export function getPublisherBooks(publisherId) {
  return request("/publishers/" + publisherId + "/books");
}

// publisher looks like: { publisherName }
export function addPublisher(publisher) {
  return request("/publishers", "POST", publisher);
}

export function updatePublisher(publisherId, publisher) {
  return request("/publishers/" + publisherId, "PUT", publisher);
}
