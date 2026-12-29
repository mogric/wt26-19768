CREATE DATABASE IF NOT EXISTS wt_lv9 CHARACTER SET utf8mb4;
USE wt_lv9;
SET NAMES utf8mb4;

-- Zadatak 1
DROP TABLE IF EXISTS artikli;
CREATE TABLE artikli (
  id INT AUTO_INCREMENT PRIMARY KEY,
  naziv VARCHAR(100) NOT NULL,
  kolicina INT UNSIGNED NOT NULL
);
INSERT INTO artikli (naziv, kolicina) VALUES
  ('Sveska', 50),
  ('Olovka', 120),
  ('Ruksak', 8),
  ('Kalkulator', 0);

-- Zadatak 2
DROP TABLE IF EXISTS prijave;
CREATE TABLE prijave (
  id INT AUTO_INCREMENT PRIMARY KEY,
  naziv VARCHAR(100) NOT NULL,
  kontakt VARCHAR(100) NOT NULL,
  internaNapomena TEXT
);
INSERT INTO prijave (naziv, kontakt, internaNapomena) VALUES
  ('Kvar projektora', 'amar@example.com', 'Provjeriti garanciju'),
  ('Spor internet', 'lejla@example.com', 'Korisnik zvao dva puta'),
  ('Pokvarena stolica', 'tarik@example.com', 'Nabaviti novu');

-- Zadatak 3
DROP TABLE IF EXISTS stavka;
CREATE TABLE stavka (
  id INT AUTO_INCREMENT PRIMARY KEY,
  naziv VARCHAR(100) NOT NULL,
  kategorija VARCHAR(100) NOT NULL,
  kolicina INT UNSIGNED NOT NULL
);
INSERT INTO stavka (naziv, kategorija, kolicina) VALUES
  ('Laptop', 'Elektronika', 5),
  ('Monitor', 'Elektronika', 7),
  ('Tastatura', 'Elektronika', 15),
  ('Stol', 'Namještaj', 4),
  ('Stolica', 'Namještaj', 12),
  ('Papir A4', 'Kancelarija', 30);
