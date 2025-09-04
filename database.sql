-- Create a database (if it doesn't exist)
CREATE DATABASE IF NOT EXISTS insights;

-- Switch to the database
USE insights;

-- Create the table
CREATE TABLE insights (
    id INT AUTO_INCREMENT PRIMARY KEY,
    end_year INT,
    intensity INT,
    sector VARCHAR(255),
    topic VARCHAR(255),
    insight VARCHAR(255),
    url VARCHAR(255),
    region VARCHAR(255),
    legion VARCHAR(255),
    start_year INT,
    impact VARCHAR(255),
    added VARCHAR(255),
    published VARCHAR(255),
    country VARCHAR(255),
    relevance INT,
    pestle VARCHAR(255),
    source VARCHAR(255),
    title VARCHAR(255),
    likelihood INT,
    reference_case_us VARCHAR(255) 
);
ALTER TABLE insights MODIFY title TEXT;
ALTER TABLE insights MODIFY url TEXT;

select count(id) from insights;
