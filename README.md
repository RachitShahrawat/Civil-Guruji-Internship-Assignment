#  Lead Management API 🚀

A robust RESTful API for a Lead Management system, built with Node.js, Express, and MongoDB. This backend service provides comprehensive endpoints for managing sales leads, created as part of an internship assessment.

---

## ✨ Features

- **Full CRUD Functionality:** Create, Read, Update, and Delete leads.
- **Advanced Querying:**
  - **Filtering:** Filter leads by their status (`New`, `Contacted`, `Qualified`, `Lost`).
  - **Sorting:** Sort leads by any field, such as `createdAt`.
  - **Pagination:** Limit the number of results per page for efficient data handling.
- **Dedicated Search Endpoint:** Perform a text-based search on lead names and emails.
- **Analytics Endpoint:** Get quick statistics, including the total number of leads and a count for each status.

---

## 🛠️ Technologies Used

- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM
- **Environment Variables:** `dotenv`

---

## ⚙️ Setup and Installation

Follow these steps to get the project running on your local machine.

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git](https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git)
    cd YOUR_REPOSITORY_NAME
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create an environment file:**
    Create a new file named `.env` in the root of your project and add your environment variables.

4.  **Add Environment Variables:**
    You will need to add your MongoDB connection string to the `.env` file.
    ```env
    PORT=3000
    MONGO_URI=your_mongodb_connection_string_here
    ```

5.  **Start the server:**
    ```bash
    node server.js
    ```
    The server will be running at `http://localhost:3000`.

---

## Endpoints API Documentation

All endpoints are prefixed with `/api`.

| Method | Endpoint                    | Description                                         | Request Body (Example)                                     |
| :----- | :-------------------------- | :-------------------------------------------------- | :--------------------------------------------------------- |
| `POST` | `/leads`                    | Create a new lead.                                  | `{ "name": "John Doe", "email": "john@test.com", "phone": "12345" }` |
| `GET`  | `/leads`                    | Get all leads. Supports filtering, sorting, & pagination. | `N/A`                                                      |
| `PUT`  | `/leads/:id`                | Update a lead by its ID.                            | `{ "status": "Qualified" }`                                |
| `DELETE`| `/leads/:id`                | Delete a lead by its ID.                            | `N/A`                                                      |
| `GET`  | `/search/leads?q={term}`    | Search for leads by a search term.                  | `N/A`                                                      |
| `GET`  | `/leads/stats`              | Get lead analytics and statistics.                  | `N/A`                                                      |

#### Query Parameter Examples for `GET /leads`:

- **Filtering:** `GET /api/leads?status=New`
- **Sorting:** `GET /api/leads?sort=-createdAt` (for newest first)
- **Pagination:** `GET /api/leads?limit=5&page=1`
- **Combined:** `GET /api/leads?status=Qualified&sort=name&limit=10`
