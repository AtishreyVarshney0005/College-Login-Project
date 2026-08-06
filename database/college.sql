CREATE DATABASE IF NOT EXISTS college_management;
USE college_management;

-- Students Table
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    roll_number VARCHAR(50),
    branch VARCHAR(50),
    semester INT,
    phone VARCHAR(20),
    address TEXT
);

-- Attendance Table
CREATE TABLE attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT,
    subject_name VARCHAR(100),
    present_classes INT,
    total_classes INT,
    FOREIGN KEY(student_id) REFERENCES students(id)
);

-- Marks Table
CREATE TABLE marks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT,
    subject_name VARCHAR(100),
    obtained_marks INT,
    total_marks INT,
    FOREIGN KEY(student_id) REFERENCES students(id)
);

-- Fees Table
CREATE TABLE fees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT,
    description VARCHAR(255),
    amount_due DECIMAL(10,2),
    due_date DATE,
    status VARCHAR(20) DEFAULT 'Pending',
    FOREIGN KEY(student_id) REFERENCES students(id)
);
