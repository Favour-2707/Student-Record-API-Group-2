<img width="205" height="53" alt="image" src="https://github.com/user-attachments/assets/e1dbb4fb-1800-4b4f-a38a-029abafc4e4a" /><img width="205" height="53" alt="image" src="https://github.com/user-attachments/assets/f0315e84-ffcd-44fb-9102-4dbc18e67238" /># Student Record API – Group 2

A RESTful API for managing student records, developed as part of the BeTechified Africa Backend Development Capstone Project.

## 1. Project Overview

The Student Record API is a RESTful application developed using JavaScript, Node.js and Express.js. It provides endpoints that allow users to create, retrieve, update and delete student records through HTTP requests.

The project demonstrates the implementation of CRUD (Create, Read, Update and Delete) operations, alongside input validation, error handling and API testing.

## 2. Core Features

The API provides the following functionality:

- **Create:** Add new student records with automatically generated IDs.
- **Read:** Retrieve all student records or an individual student using their ID.
- **Update:** Modify the details of an existing student.
- **Delete:** Remove a student record using their ID.
- **Input Validation:** Check required fields and ensure that student ages are positive whole numbers.
- **Error Handling:** Return appropriate HTTP status codes and error messages when requests are invalid or records cannot be found.

## 3. Technologies and Tools

The project was developed using the following technologies and tools:

- **JavaScript:** Main programming language.
- **Node.js:** JavaScript runtime environment.
- **Express.js:** Framework used to build the RESTful API.
- **Postman:** Used to send HTTP requests and test API endpoints.
- **Git:** Version control system.
- **GitHub:** Repository hosting, collaboration and pull request management.
- **dotenv:** Used to manage environment variables.

## 4. Getting Started

Follow these instructions to download and run the project locally.

### Prerequisites

Ensure that the following are installed on your computer:

- Node.js
- npm (Node Package Manager)
- Git
- Postman (for API testing)

### Installation

**Step 1: Clone the repository**

```bash
git clone https://github.com/Favour-2707/Student-Record-API-Group-2.git
```

**Step 2: Navigate into the project directory**

```bash
cd Student-Record-API-Group-2
```

**Step 3: Install the project dependencies**

```bash
npm install
```

**Step 4: Configure environment variables (optional)**

Create a `.env` file in the root directory and add:

```env
PORT=3000
```

If no port is specified, the application defaults to port 3000.

**Step 5: Start the application**

```bash
npm start
```

Once the server starts successfully, the terminal should display:

```text
Group 2 Project
Server running on port 3000
```

The API can now be accessed locally at:

```text
http://localhost:3000
```

## 5. API Documentation

The API uses HTTP methods to perform CRUD operations on student records.

**Base URL:**

```text
http://localhost:3000
```

### Available Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Displays the API welcome message. |
| GET | `/students` | Retrieves all student records. |
| GET | `/students/:id` | Retrieves a student using their ID. |
| POST | `/students` | Adds a new student record. |
| PUT | `/students/:id` | Updates an existing student record. |
| DELETE | `/students/:id` | Deletes a student record. |

### A. GET – Retrieve All Students

**Endpoint:**

```http
GET /students
```

Retrieves all available student records.

**Example response (200 OK):**

```json
[
  {
    "id": 1,
    "name": "Ada",
    "age": 20,
    "course": "Computer Science"
  },
  {
    "id": 2,
    "name": "Tunde",
    "age": 22,
    "course": "Engineering"
  }
]
```

### B. GET – Retrieve a Single Student

**Endpoint:**

```http
GET /students/1
```

Retrieves an individual student using their unique ID.

**Example response (200 OK):**

```json
{
  "id": 1,
  "name": "Ada",
  "age": 20,
  "course": "Computer Science"
}
```

If the student does not exist, the API returns:

**404 Not Found**

```json
{
  "error": "Student not found"
}
```

### C. POST – Add a New Student

**Endpoint:**

```http
POST /students
```

Adds a new student record. The student ID is generated automatically by the application.

**Request body:**

```json
{
  "name": "Grace Banda",
  "age": 21,
  "course": "Computer Engineering"
}
```

**Example response (201 Created):**

```json
{
  "id": 3,
  "name": "Grace Banda",
  "age": 21,
  "course": "Computer Engineering"
}
```

#### Input Validation

The POST endpoint validates the submitted information before creating a student record.

- Name must be provided and must not be empty.
- Age must be provided.
- Course must be provided and must not be empty.
- Age must be a positive whole number.

If required fields are missing or empty, the API returns **400 Bad Request**.

**Example validation response:**

```json
{
  "message": "Missing or empty required fields",
  "missingFields": [
    "course"
  ]
}
```

If the age is invalid, the API returns:

```json
{
  "message": "Age must be a positive whole number"
}
```

### D. PUT – Update a Student

**Endpoint:**

```http
PUT /students/3
```

Updates the details of an existing student using their ID.

The request must include the student's name, age and course.

**Request body:**

```json
{
  "name": "John Doe",
  "age": 21,
  "course": "Electrical Engineering"
}
```

**Example response (200 OK):**

```json
{
  "id": 3,
  "name": "John Doe",
  "age": 21,
  "course": "Electrical Engineering"
}
```

The endpoint validates the submitted information before updating the record. Invalid or incomplete information returns **400 Bad Request**.

If the specified student does not exist, the API returns **404 Not Found**.

### E. DELETE – Remove a Student

**Endpoint:**

```http
DELETE /students/3
```

Deletes an existing student record using their ID.

**Example response (200 OK):**

```json
{
  "message": "Student deleted successfully"
}
```

If the student does not exist, the API returns **404 Not Found**.

```json
{
  "message": "Student not found"
}
```

## 6. Testing the API

Postman was used to test the API endpoints and verify that the CRUD operations work as expected.

The testing process includes:

- Retrieving all student records.
- Retrieving an individual student by ID.
- Adding a new student with valid information.
- Testing validation using missing or invalid information.
- Updating an existing student record.
- Deleting an existing student record.
- Testing error handling when a student cannot be found.

All requests can be tested using the local server address:

```text
http://localhost:3000
```

For POST and PUT requests, select **Body → raw → JSON** in Postman.

## 7. Project Structure

The repository contains the following main files:

```text
Student-Record-API-Group-2/
│
├── students.js
│   └── Main application file containing the
│       Express setup, student data and API routes.
│
├── package.json
│   └── Project information, dependencies and scripts.
│
├── package-lock.json
│   └── Records the installed dependency versions.
│
├── .gitignore
│   └── Specifies files and directories Git should ignore.
│
└── README.md
    └── Project documentation.
```

## 8. Data Storage and Limitations

The current implementation stores student records in an in-memory JavaScript array.

This means that student records can be created, retrieved, updated and deleted while the server is running. However, the records are not permanently stored in a database and will reset to the initial sample data when the application restarts.

The project focuses on demonstrating fundamental backend development concepts and RESTful API operations.

## 9. Group Members and Contributions

The Student Record API was developed collaboratively by the following Group 2 members:

| Member | Contribution |
|---|---|
| Taiwo Olotu | Project setup, repository configuration and initial documentation. |
| Esther Omotolani Lawal | Implementation of GET routes for retrieving student records. |
| Maheux Songotem Divine Favour | Implementation of the POST route for adding students. |
| Favour Mtalika | Input validation for required student details and API testing. |
| Abdullah Yekken Abdulraheem | Implementation of the PUT route for updating student records. |
| Angwi Lorieta Mbahnyam | Implementation of the DELETE route for removing student records. |
| Idelphonse Carlos Daga | Postman API testing and collection preparation. |
| Omeiza Mujtaba | Postman testing, presentation and demonstration preparation. |

## 10. Version Control and Collaboration

Git and GitHub were used to manage the development process and coordinate contributions from all group members.

Each member contributed to the project through their assigned tasks. Feature branches and pull requests were used to review and integrate changes into the main branch.

**GitHub Repository:**

https://github.com/Favour-2707/Student-Record-API-Group-2

## 11. Project Acknowledgement

We acknowledge the collective effort, collaboration and contributions of all eight Group 2 members in planning, developing, testing, documenting and presenting this project.

This capstone project represents our practical application of backend development concepts and our commitment to learning through teamwork.

**Developed as part of the BeTechified Africa Backend Development Capstone Project.**
