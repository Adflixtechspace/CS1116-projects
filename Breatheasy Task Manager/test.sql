SELECT *
FROM users;
SELECT *
FROM tasks;
SELECT *
FROM worrybox;
SELECT *
FROM suggestions;

UPDATE users 
SET isadmin = TRUE 
WHERE username = 'admin1';