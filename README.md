# Personal Expense Tracker

A full-stack web app for recording and reviewing personal expenses. A React frontend talks to a FastAPI REST API, which stores data in Oracle Database 21c through SQLAlchemy.

## Screenshots

> Screenshots will be added soon.

| Page | Screenshot |
|---|---|
| Dashboard | _Placeholder_ |
| Expense list | _Placeholder_ |
| Add / edit expense | _Placeholder_ |

## Features

- Add, view, edit and delete expenses, with a confirmation before deleting
- Record a title, amount, category, date and optional description
- Search by title or description, filter by category, and sort by date or amount
- Dashboard with total spending, this month's spending, transaction count, average and recent transactions
- Six-month spending chart and category breakdown chart
- Monthly budget progress bar
- Form validation, loading states and API error messages
- Light and dark themes, currency symbol selection and a mobile-friendly layout

**Current limitations:** there is no login or user accounts. Profile, budget, currency and theme settings reset when the page is refreshed. Changing the currency changes the symbol only and does not convert amounts.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router, Recharts, Axios, Vite, CSS |
| Backend | Python, FastAPI, Pydantic, Uvicorn |
| Data access | SQLAlchemy, python-oracledb |
| Database | Oracle Database 21c |

## Project Structure

```text
.
├── Backend/
│   ├── main.py          # FastAPI app, CORS and routes
│   ├── crud.py          # Database operations
│   ├── database.py      # Oracle connection and sessions
│   ├── model.py         # SQLAlchemy model
│   ├── schemas.py       # Request and response schemas
│   └── auth.py          # Empty (authentication is not implemented)
├── expense-tracker/
│   ├── public/
│   ├── src/
│   │   ├── components/  # Reusable UI: forms, tables, charts, layout
│   │   ├── context/     # Expense, settings and notification state
│   │   ├── data/        # Category list
│   │   ├── pages/       # Dashboard, expenses, add, edit, settings
│   │   ├── services/    # Axios API calls and data mapping
│   │   ├── styles/      # Global styles
│   │   ├── utils/       # Date, currency and summary helpers
│   │   ├── App.jsx      # Routes
│   │   └── main.jsx     # Entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js   # Dev server and API proxy
└── README.md
```

## Prerequisites

- [Python](https://www.python.org/downloads/) (developed with 3.13)
- [Node.js](https://nodejs.org/) 18 or 20+, which includes npm
- Oracle Database 21c (Express Edition works)
- SQL\*Plus or SQL Developer
- Git

Clone the repository, replacing the placeholders with your own:

```bash
git clone <your-repository-url>
cd <your-repository-folder>
```

Set up the [database](#oracle-database-configuration) first, then the backend and frontend.

## Backend Setup

1. Go to the backend folder and create a virtual environment:

   ```bash
   cd Backend
   python -m venv venv
   ```

2. Activate it:

   ```bash
   # Windows (PowerShell)
   venv\Scripts\Activate.ps1

   # Windows (Command Prompt)
   venv\Scripts\activate.bat

   # macOS / Linux
   source venv/bin/activate
   ```

3. Install the packages:

   ```bash
   pip install fastapi uvicorn sqlalchemy oracledb
   ```

4. Set your database connection details (see [Environment Variables](#environment-variables)).

5. Start the server:

   ```bash
   uvicorn main:app --reload
   ```

The API runs at `http://127.0.0.1:8000`, with interactive documentation at `http://127.0.0.1:8000/docs`.

## Frontend Setup

Open a second terminal in the project root:

```bash
cd expense-tracker
npm install
npm run dev
```

Open `http://localhost:5173`. Keep the backend running while you use the app.

During development, requests to `/api` are forwarded to `http://127.0.0.1:8000` by the proxy in `vite.config.js`. If your backend uses a different address, change the proxy `target` there.

## API Endpoints

| Method | Endpoint | Description | Success |
|---|---|---|---|
| `POST` | `/expenses` | Create an expense | `201` |
| `GET` | `/expenses` | List all expenses | `200` |
| `GET` | `/expenses/{expense_id}` | Get one expense | `200` |
| `PUT` | `/expenses/{expense_id}` | Replace an expense | `200` |
| `DELETE` | `/expenses/{expense_id}` | Delete an expense | `200` |

A missing ID returns `404`. Invalid input returns `422`.

**Request body** for `POST` and `PUT`:

```json
{
  "title": "Lunch",
  "amount": 150.50,
  "category": "Food",
  "expense_date": "2026-12-27",
  "description": "Lunch with friends"
}
```

`description` is optional. All other fields are required.

**Response:**

```json
{
  "id": 1,
  "title": "Lunch",
  "amount": "150.50",
  "category": "Food",
  "expense_date": "2026-12-27",
  "description": "Lunch with friends"
}
```

The frontend converts `amount` to a number, and maps `expense_date` to its own `date` field.

**Categories:** the app saves `Food`, `Travel` (shown as "Transport"), `Education`, `Housing`, `Utilities`, `Shopping`, `Health`, `Entertainment` and `Other`. Unrecognised stored values are shown as "Other".

## Oracle Database Configuration

The default Express Edition connection uses host `localhost`, port `1521` and service name `XEPDB1`.

**1. Create a dedicated user.** Connect to `XEPDB1` as an administrator and run the following, replacing `<your_password>`:

```sql
CREATE USER expense_user IDENTIFIED BY "<your_password>";
GRANT CREATE SESSION, CREATE TABLE TO expense_user;
ALTER USER expense_user QUOTA UNLIMITED ON USERS;
```

**2. Create the table.** Connect as `expense_user` and run:

```sql
CREATE TABLE expenses (
    id            NUMBER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    title         VARCHAR2(100) NOT NULL,
    amount        NUMBER(10, 2) NOT NULL,
    category      VARCHAR2(50)  NOT NULL,
    expense_date  DATE          NOT NULL,
    description   VARCHAR2(500)
);
```

The application does not create the table automatically. If you already have an `expenses` table, connect as the user that owns it and skip these steps.

## Environment Variables

### Backend

`Backend/database.py` needs your connection details. To keep the password out of Git, read them from environment variables by replacing the `DATABASE=URL.create(...)` block with:

```python
import os

DATABASE = URL.create(
    "oracle+oracledb",
    username=os.environ["DB_USER"],
    password=os.environ["DB_PASSWORD"],
    host=os.getenv("DB_HOST", "localhost"),
    port=int(os.getenv("DB_PORT", "1521")),
    query={"service_name": os.getenv("DB_SERVICE", "XEPDB1")},
)
```

Then set the variables in the same terminal before starting the server:

```bash
# Windows (PowerShell)
$env:DB_USER="expense_user"
$env:DB_PASSWORD="<your_password>"

# macOS / Linux
export DB_USER="expense_user"
export DB_PASSWORD="<your_password>"
```

### Frontend (optional)

| Variable | Default | Purpose |
|---|---|---|
| `VITE_API_URL` | `/api` | Base URL for API requests |

You do not need this for local development. If you set it to a full backend URL in `expense-tracker/.env.local`, add the frontend's address to `allow_origins` in `Backend/main.py`. Never put secrets in `VITE_` variables, because they are visible in the browser.

## Future Improvements

- User registration and login, with separate expenses for each user
- Save profile and budget settings in the database
- Category-wise budgets
- Date range filters and CSV export
- Server-side pagination and filtering
- Stronger backend validation for amounts and text lengths
- A `requirements.txt` file and automated tests
- Production deployment configuration
