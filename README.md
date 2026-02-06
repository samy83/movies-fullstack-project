# Movies Full-Stack Project

This workspace contains a complete full-stack application for managing movies.

## Project Structure

```
movies-fullstack-project/
├── backend/          # Spring Boot Java backend (Movies-ms)
│   ├── src/
│   │   └── main/
│   │       └── java/org/com/ex/
│   │           ├── controller/    # REST API controllers
│   │           ├── model/         # Entity models
│   │           ├── repository/    # Data repositories
│   │           └── service/       # Business logic
│   └── pom.xml       # Maven configuration
│
└── frontend/         # Angular frontend application
    ├── src/
    │   └── app/
    └── package.json  # NPM dependencies
```

## Backend (Spring Boot)

The backend is a Spring Boot application using:
- **Java 17**
- **Spring Boot 2.7.5**
- **Spring Data JPA**
- **H2 Database** (embedded)
- **Maven** for dependency management

### API Endpoints
- `GET /api/movies` - Get all movies
- `POST /api/movies` - Add a new movie

### Movie Model
```java
{
  "id": long,
  "imdbID": string,
  "title": string,
  "year": string,
  "type": string,
  "imageUrl": string
}
```

### Running the Backend
```bash
cd backend
mvn spring-boot:run
```

Backend runs on: `http://localhost:8080`

## Frontend (Angular)

The frontend is an Angular application for displaying and managing the movie catalog.

### Running the Frontend
```bash
cd frontend
npm install
npm start
```

Frontend runs on: `http://localhost:4200`

## Getting Started

1. **Start the Backend:**
   ```bash
   cd backend
   mvn spring-boot:run
   ```

2. **Start the Frontend:**
   ```bash
   cd frontend
   npm install
   npm start
   ```

3. **Access the Application:**
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:8080/api/movies

## Development

- Backend code: `backend/src/main/java/org/com/ex/`
- Frontend code: `frontend/src/app/`
