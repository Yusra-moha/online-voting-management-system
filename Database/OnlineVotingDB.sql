-- CREATE DATABASE
CREATE DATABASE OnlineVotingDB;
GO

USE OnlineVotingDB;
GO


--Table 1

CREATE TABLE Users (
    UserID INT PRIMARY KEY IDENTITY(1,1),
    FullName NVARCHAR(100) NOT NULL,
    Email NVARCHAR(100) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(100) NOT NULL,
    Role NVARCHAR(20) NOT NULL
);


--Table 2

CREATE TABLE Elections (
    ElectionID INT PRIMARY KEY IDENTITY(1,1),
    ElectionName NVARCHAR(100) NOT NULL,
    StartDate DATE NOT NULL,
    EndDate DATE NOT NULL
);


-- Table 3

CREATE TABLE Candidates (
    CandidateID INT PRIMARY KEY IDENTITY(1,1),
    FullName NVARCHAR(100) NOT NULL,
    PartyName NVARCHAR(100),
    ElectionID INT,
    FOREIGN KEY (ElectionID) REFERENCES Elections(ElectionID)
);


-- Table 4

CREATE TABLE Votes (
    VoteID INT PRIMARY KEY IDENTITY(1,1),
    UserID INT NOT NULL,
    CandidateID INT NOT NULL,
    ElectionID INT NOT NULL,
    VoteDate DATETIME DEFAULT GETDATE(),

    FOREIGN KEY (UserID) REFERENCES Users(UserID),
    FOREIGN KEY (CandidateID) REFERENCES Candidates(CandidateID),
    FOREIGN KEY (ElectionID) REFERENCES Elections(ElectionID),

    UNIQUE (UserID, ElectionID)
);




--Insert users

INSERT INTO Users (FullName, Email, PasswordHash, Role)
VALUES 
('Admin User', 'admin@gmail.com', 'admin123', 'Admin'),
('Ahmed Ali', 'ahmed6@gmail.com', '1234', 'Voter'),
('Zahra Mohamed', 'zahra@gmail.com', '1234', 'Voter'),
('Hassan Omar', 'hassan@gmail.com', '1234', 'Voter');

--Insert Elections

INSERT INTO Elections (ElectionName, StartDate, EndDate)
VALUES 
('University Student Election', '2026-06-01', '2026-06-10'),
('University President Election', '2026-07-01', '2026-07-05');

--Insert Candidates

INSERT INTO Candidates (FullName, PartyName, ElectionID)
VALUES 
('Farax Ahmed', 'Education Party', 2),
('Maariya Abdulahi', 'Student Union', 2),
('Zaki Ali', 'Youth Party', 1),
('Amira Ali', 'Innovation Party', 1);

--Insert Votes

INSERT INTO Votes (UserID, CandidateID, ElectionID)
VALUES 
(2, 3, 1),
(3, 4, 1),
(4, 1, 2);



SELECT * FROM Users;
SELECT * FROM Elections;
SELECT * FROM Candidates;
SELECT * FROM Votes;