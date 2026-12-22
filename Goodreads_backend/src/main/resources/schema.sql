DROP TABLE IF EXISTS book_author;
DROP TABLE IF EXISTS book;
DROP TABLE IF EXISTS publisher;
DROP TABLE IF EXISTS author;

CREATE TABLE publisher (
    publisherId INT PRIMARY KEY AUTO_INCREMENT,
    publisherName VARCHAR(255)
);

CREATE TABLE author (
    authorId INT PRIMARY KEY AUTO_INCREMENT,
    authorName VARCHAR(255)
);

CREATE TABLE book (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255),
    imageUrl VARCHAR(500),
    description VARCHAR(2000),
    bookContent CLOB,
    publisherId INT,
    FOREIGN KEY (publisherId) REFERENCES publisher(publisherId)
);

CREATE TABLE IF NOT EXISTS book_author (
    bookId INT,
    authorId INT,
    PRIMARY KEY (bookId, authorId),
    FOREIGN KEY (bookId) REFERENCES book(id),
    FOREIGN KEY (authorId) REFERENCES author(authorId)
);

DROP TABLE IF EXISTS app_user;

CREATE TABLE app_user (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(255) UNIQUE,
    password VARCHAR(255),
    role VARCHAR(50)
);
