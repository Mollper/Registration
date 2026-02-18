CREATE DATABASE hackathon_db;

USE hackathon_db;

CREATE TABLE registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    school VARCHAR(150) NOT NULL,
    grade VARCHAR(10) NOT NULL,
    team_name VARCHAR(100) NOT NULL,
    role VARCHAR(50) NOT NULL,
    languages TEXT,
    experience VARCHAR(50) NOT NULL,
    motivation TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
