-- Run this in MySQL to set up the Aegis database

CREATE DATABASE IF NOT EXISTS aegis;
USE aegis;

CREATE TABLE IF NOT EXISTS users (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  full_name  VARCHAR(100)        NOT NULL,
  email      VARCHAR(150)        NOT NULL UNIQUE,
  username   VARCHAR(80)         NOT NULL UNIQUE,
  password   VARCHAR(255)        NOT NULL,
  role       ENUM('admin','user') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP           DEFAULT CURRENT_TIMESTAMP
);
