# 🔍  Search Microservice

**Find Ideas Faster.**

![Node.js](https://img.shields.io/badge/Node.js-111111?style=for-the-badge&logo=nodedotjs&logoColor=39FF14)
![Express.js](https://img.shields.io/badge/Express.js-111111?style=for-the-badge&logo=express&logoColor=39FF14)
![JavaScript](https://img.shields.io/badge/JavaScript-111111?style=for-the-badge&logo=javascript&logoColor=39FF14)
![REST API](https://img.shields.io/badge/REST_API-111111?style=for-the-badge&logoColor=39FF14)

## Overview

The Search Microservice is a lightweight REST API designed to search and filter records using keywords.

Originally developed for LightBulb!, the service operates independently from the main application and communicates through HTTP requests and JSON responses.

## Features

- Case-insensitive keyword searching.
- Partial keyword matching.
- Search across note titles and descriptions.
- Automatic removal of surrounding keyword whitespace.
- Input validation.
- Returns matching records and result counts.
- Independent microservice architecture.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- CORS
- REST API
- JSON

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/HectFuen/Search-microservice.git
cd Search-microservice
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the microservice

```bash
node server.js
```

The service runs locally at:

`http://127.0.0.1:3002`

## API Documentation

### POST /search

Searches an array of notes for a specified keyword.

### Request Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| keyword | String | Yes | Keyword to search for |
| notes | Array | Yes | Collection of notes to search |

Each notes should contain string-valued title and description fields when provided.

### Example Request

```json
{
  "keyword": "game",
  "notes": [
    {
      "id": 1,
      "title": "Game Design",
      "description": "Develop a survival adventure."
    },
    {
      "id": 2,
      "title": "Film Project",
      "description": "Write a screenplay."
    }
  ]
}
```

### Example Response


```json
{
  "results": [
    {
      "id": 1,
      "title": "Game Design",
      "description": "Develop a survival adventure."
    }
  ],
  "count": 1
}
```

### Invalid Request

HTTP Status: 400 Bad Request

```json
{
  "error": "A keyword and an array of notes are required."
}
```

If no matching notes are found, the service returns an empty results array and a count of zero.

An empty or whitespace-only keyword returns all notes with valid field types.

## Testing

The service can be tested independently using Postman, curl, or another HTTP client.

```bash
curl -X POST http://127.0.0.1:3002/search \
  -H "Content-Type: application/json" \
  -d '{"keyword":"game","notes":[{"title":"Game Design","description":"Adventure project"}]}'
```

## LightBulb! Integration

The LightBulb! application sends a keyword and its collection of notes to the Search Microservice. The service processes the request and returns matching notes, which the main application uses to filter the displayed results.

[View LightBulb!](https://github.com/HectFuen/LightBulb)

## Future Improvements

- Search by multiple keywords.
- Tag-based filtering.
- Advanced sorting options.
- Expanded input validation.
- Automated API testing.

## Credits

**Developer:** Hector Fuentes

Developed as part of CS361: Software Engineering I at Oregon State University.

---

*Part of the LightBulb! microservice ecosystem.*
