CREATE DATABASE IF NOT EXISTS node_kirjasto;
USE node_kirjasto;

CREATE TABLE IF NOT EXISTS book (
  id_book int(11) NOT NULL AUTO_INCREMENT,
  name varchar(255) DEFAULT NULL,
  author varchar(255) DEFAULT NULL,
  isbn varchar(20) DEFAULT NULL,
  PRIMARY KEY (id_book)
);

CREATE TABLE IF NOT EXISTS borrower (
  fname varchar(40) DEFAULT NULL,
  lname varchar(40) DEFAULT NULL,
  streetaddress varchar(40) DEFAULT NULL,
  id_borrower int(11) NOT NULL AUTO_INCREMENT,
  PRIMARY KEY (id_borrower)
);