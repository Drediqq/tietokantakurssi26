USE arviointi;

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE arviointi;
TRUNCATE TABLE opintojakso;
TRUNCATE TABLE opiskelija;
SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO opintojakso (koodi, laajuus, nimi) VALUES
('T20041', 3, 'Tieto kannattaa'),
('T20042', 3, 'Liike-elaman tarpeeton tietous'),
('T20043', 3, 'Fysiikka 0'),
('T20044', 6, 'Elektroniikan perusteettomat'),
('T20045', 5, 'Kellarihumppa'),
('T20046', 3, 'Matematiikka 64'),
('T20047', 3, 'Ruotsiton Ruotsi'),
('T20048', 3, 'Viinin salat');

INSERT INTO opiskelija (etunimi, sukunimi, osoite, luokkatunnus) VALUES
('Aku', 'Ankka', 'Ankkalinna 313', 'TTE3SNH'),
('Roope', 'Ankka', 'Ankkalinna 314', 'TTE3SNH'),
('Iines', 'Ankka', 'Ankkalinna 315', 'TTE4SNL'),
('Mikki', 'Hiiri', 'Ankkalinna 316', 'TTE2SNO'),
('Hessu', 'Hopo', 'Ankkalinna 317', 'TTE2SNO'),
('Kroisos', 'Pennanen', 'Ankkalinna 666', 'LL666HE');

INSERT INTO arviointi (paivamaara, arvosana, idOpiskelija, idOpintojakso) VALUES
('2014-09-05', 3, 1, 1),
('2014-09-05', 3, 1, 3),
('2014-09-05', 0, 1, 7),
('2014-09-05', 4, 2, 1),
('2014-09-05', 2, 2, 3),
('2014-09-05', 4, 3, 1),
('2014-09-05', 3, 3, 3),
('2014-09-05', 5, 4, 1),
('2014-09-05', 4, 4, 3),
('2014-09-05', 5, 5, 3),
('2014-09-05', 1, 5, 1),
('2014-09-05', 0, 6, 3),
('2014-09-05', 0, 6, 2),
('2014-09-05', 0, 6, 1);