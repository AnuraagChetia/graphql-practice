## GraphQL Practice

Simple Node.js GraphQL API using `express`, `graphql`, `graphql-http`, and the `ruru` IDE.

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

```bash
npm install
```

### Running the server

```bash
npm start
```

This will start the server on `http://localhost:3000`.

- **GraphQL endpoint**: `http://localhost:3000/graphql`
- **GraphQL IDE (Ruru)**: `http://localhost:3000/`

### Example queries

Basic hello:

```graphql
{
  hello
}
```

List all users:

```graphql
{
  users {
    id
    name
    email
    role
  }
}
```

Get a single user by ID:

```graphql
{
  user(id: 1) {
    id
    name
    email
  }
}
```

Get authors and their books:

```graphql
{
  authors {
    id
    name
    books {
      id
      title
      publishedYear
    }
  }
}
```

Get a single author with books:

```graphql
{
  author(id: 1) {
    id
    name
    books {
      id
      title
    }
  }
}
```

Get books with their author:

```graphql
{
  books {
    id
    title
    author {
      id
      name
    }
  }
}
```

### Notes

- Data is in-memory only (arrays in `server.js`), so changes reset when the server restarts.
- This project is meant for learning GraphQL schemas, types, and resolvers.
