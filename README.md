
## Assignment Requirements

- **Goal**: Build a simple Expense Management System (Add, List, Monthly Total, Category Filter).

- **Instructions**:
  1. Create a new NestJS project.
  2. Setup MongoDB connection via `.env`.
  3. Follow folder structure: `dto/`, `interfaces/`, `schema/`, `controller/`, `service/`, `module/`.
  4. Modules:
     - **Category**: `name`, `slug`, soft delete
     - **Expense**: `title`, `amount`, `categoryId`, `date`, `note`, soft delete
  5. APIs:
     - `POST /categories`, `GET /categories`
     - `POST /expenses`, `GET /expenses` (filter by month, category)
     - `GET /reports/summary` → show total & category-wise total for month
  6. Use `ValidationPipe`, `PaginationDto`, and `ResponsePayload` format.
  7. Use Mongoose with proper indexing.
  8. Push full project + Postman collection to GitHub (public repo).



## Postman Collection

Import the JSON below into Postman. It includes example requests for Categories, Expenses, and Reports. Update the `{{baseUrl}}` variable if your server runs on a different port.

```json
{
  "info": {
    "name": "Day7 Expense Management",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Categories",
      "item": [
        {
          "name": "Create Category",
          "request": {
            "method": "POST",
            "header": [
              { "key": "Content-Type", "value": "application/json" }
            ],
            "url": { "raw": "{{baseUrl}}/categories", "host": ["{{baseUrl}}"], "path": ["categories"] },
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"Food\",\n  \"slug\": \"food\"\n}"
            }
          }
        },
        {
          "name": "List Categories",
          "request": {
            "method": "GET",
            "url": { "raw": "{{baseUrl}}/categories", "host": ["{{baseUrl}}"], "path": ["categories"] }
          }
        }
      ]
    },
    {
      "name": "Expenses",
      "item": [
        {
          "name": "Create Expense",
          "request": {
            "method": "POST",
            "header": [
              { "key": "Content-Type", "value": "application/json" }
            ],
            "url": { "raw": "{{baseUrl}}/expenses", "host": ["{{baseUrl}}"], "path": ["expenses"] },
            "body": {
              "mode": "raw",
              "raw": "{\n  \"title\": \"Lunch\",\n  \"amount\": 12.5,\n  \"categoryId\": \"<REPLACE_WITH_CATEGORY_ID>\",\n  \"date\": \"2025-10-20T12:00:00.000Z\",\n  \"note\": \"Burger\"\n}"
            }
          }
        },
        {
          "name": "List Expenses (no filter)",
          "request": {
            "method": "GET",
            "url": {
              "raw": "{{baseUrl}}/expenses?page=1&limit=10",
              "host": ["{{baseUrl}}"],
              "path": ["expenses"],
              "query": [
                { "key": "page", "value": "1" },
                { "key": "limit", "value": "10" }
              ]
            }
          }
        },
        {
          "name": "List Expenses (month & year)",
          "request": {
            "method": "GET",
            "url": {
              "raw": "{{baseUrl}}/expenses?month=10&year=2025&page=1&limit=10",
              "host": ["{{baseUrl}}"],
              "path": ["expenses"],
              "query": [
                { "key": "month", "value": "10" },
                { "key": "year", "value": "2025" },
                { "key": "page", "value": "1" },
                { "key": "limit", "value": "10" }
              ]
            }
          }
        },
        {
          "name": "List Expenses (with category filter)",
          "request": {
            "method": "GET",
            "url": {
              "raw": "{{baseUrl}}/expenses?month=10&year=2025&categoryId=<REPLACE_WITH_CATEGORY_ID>&page=1&limit=10",
              "host": ["{{baseUrl}}"],
              "path": ["expenses"],
              "query": [
                { "key": "month", "value": "10" },
                { "key": "year", "value": "2025" },
                { "key": "categoryId", "value": "<REPLACE_WITH_CATEGORY_ID>" },
                { "key": "page", "value": "1" },
                { "key": "limit", "value": "10" }
              ]
            }
          }
        }
      ]
    },
    {
      "name": "Reports",
      "item": [
        {
          "name": "Monthly Summary",
          "request": {
            "method": "GET",
            "url": {
              "raw": "{{baseUrl}}/reports/summary?month=10&year=2025",
              "host": ["{{baseUrl}}"],
              "path": ["reports","summary"],
              "query": [
                { "key": "month", "value": "10" },
                { "key": "year", "value": "2025" }
              ]
            }
          }
        }
      ]
    }
  ],
  "variable": [
    { "key": "baseUrl", "value": "http://localhost:3000" }
  ]
}
```
