
# FSD Workshop-I Lab Experiments

**Course:** FSD Workshop-I  
**Course Code:** 25VA351  
**Program:** B.Tech Electronics and Communication Engineering  
**Semester:** III  
**Session:** 2026-27  
**College:** ABES Engineering College, Ghaziabad

## Overview

This repository contains practical experiments completed as part of the Full Stack Development (FSD) Workshop-I laboratory.

The experiments cover Node.js, Express.js, GraphQL, MongoDB, REST APIs and Git version control.

## Experiments

| No. | Experiment | Folder |
|---|---|---|
| 1 | Node.js Event-Driven Programming and Event Loop | exp1-events |
| 2 | File Handling Using Node.js fs Module | exp2-file-handling |
| 3 | Creating a Basic HTTP Server Using Node.js | exp3-http-server |
| 4 | Building a Basic GraphQL API | exp4-graphql-api |
| 5 | GET, POST, PUT and DELETE Routes | exp5-crud-routes |
| 6 | Express Server Serving Separate HTML Pages | exp6-express-html |
| 7 | MongoDB Database and Collection Setup | exp7-mongodb-setup |
| 8 | MongoDB CRUD Operations Using mongosh | exp8-mongodb-crud |
| 9 | REST API Using Express and MongoDB | exp9-student-api |
| 10 | Version Control and GitHub Submission | Repository root |

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- GraphQL
- Git and GitHub
- Postman
- Visual Studio Code

## Prerequisites

- Node.js and npm
- MongoDB Community Server
- MongoDB Shell (mongosh)
- Visual Studio Code
- Git
- Postman

## Running the Student REST API

Navigate to Experiment 9:

```bash
cd exp9-student-api
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside `exp9-student-api`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
```

Start the server:

```bash
node server.js
```

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /students | Add a student |
| GET | /students | Retrieve all students |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## Git Version Control

This repository uses Git for version control.

```bash
git status
git add .
git commit -m "Your commit message"
git push origin main
```

## Security

- `node_modules` is excluded from Git.
- `.env` files are excluded from Git.
- Database credentials and other secrets should never be uploaded to GitHub.

## Repository

GitHub: https://github.com/Tanmay1507s/FSD-Workshop-l-Lab-Manual.git
