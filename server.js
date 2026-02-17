import express from "express";
import {
  GraphQLObjectType,
  GraphQLString,
  GraphQLSchema,
  GraphQLInt,
  GraphQLNonNull,
  GraphQLList,
} from "graphql";
import { createHandler } from "graphql-http/lib/use/express";
import { ruruHTML } from "ruru/server";

export const AuthorType = new GraphQLObjectType({
  name: "Author",
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLInt) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    role: { type: GraphQLString },
    books: {
      type: new GraphQLList(BookType),
      resolve: (parent) => {
        return books.filter((book) => book.authorId === parent.id);
      },
    },
  }),
});

export const BookType = new GraphQLObjectType({
  name: "Book",
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLInt) },
    title: { type: new GraphQLNonNull(GraphQLString) },
    isbn: { type: new GraphQLNonNull(GraphQLString) },
    publishedYear: { type: new GraphQLNonNull(GraphQLInt) },
    authorId: { type: new GraphQLNonNull(GraphQLInt) },
    author: {
      type: AuthorType,
      resolve: (parent) => {
        return authors.find((author) => author.id === parent.authorId);
      },
    },
  }),
});

export const UserType = new GraphQLObjectType({
  name: "User",
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLInt) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    email: { type: new GraphQLNonNull(GraphQLString) },
    role: { type: GraphQLString },
  }),
});

//sample data
export const users = [
  { id: 1, name: "Sarah Chen", email: "sarah@example.com", role: "developer" },
  { id: 2, name: "Mike Johnson", email: "mike@example.com", role: "designer" },
  { id: 3, name: "Emma Wilson", email: "emma@example.com", role: "manager" },
];

export const authors = [
  { id: 1, name: "Margaret Atwood", email: "margaret@example.com" },
  { id: 2, name: "Haruki Murakami", email: "haruki@example.com" },
];

export const books = [
  {
    id: 1,
    title: "The Handmaid's Tale",
    isbn: "978-0-385-49081-8",
    publishedYear: 1985,
    authorId: 1,
  },
  {
    id: 2,
    title: "Norwegian Wood",
    isbn: "978-0-375-70427-8",
    publishedYear: 1987,
    authorId: 2,
  },
  {
    id: 3,
    title: "Oryx and Crake",
    isbn: "978-0-385-50385-4",
    publishedYear: 2003,
    authorId: 1,
  },
];

const Query = new GraphQLObjectType({
  name: "Query",
  fields: {
    hello: {
      type: GraphQLString,
      resolve: () => "Hello World",
    },
    users: {
      type: new GraphQLList(UserType),
      resolve: () => users,
    },
    user: {
      type: UserType,
      args: {
        id: { type: new GraphQLNonNull(GraphQLInt) },
      },
      resolve: (parent, args) => users.find((user) => user.id === args.id),
    },
    authors: {
      type: new GraphQLList(AuthorType),
      resolve: () => authors,
    },
    author: {
      type: AuthorType,
      args: {
        id: { type: new GraphQLNonNull(GraphQLInt) },
      },
      resolve: (parent, args) => {
        return authors.find((author) => author.id === args.id);
      },
    },
    books: {
      type: new GraphQLList(BookType),
      resolve: () => books,
    },
    book: {
      type: BookType,
      args: {
        id: { type: new GraphQLNonNull(GraphQLInt) },
      },
      resolve: (parent, args) => {
        return books.find((book) => book.id === args.id);
      },
    },
  },
});

const schema = new GraphQLSchema({
  query: Query,
});

const app = express();

app.all("/graphql", createHandler({ schema }));

//Serve GraphiQL IDE
app.get("/", (req, res) => {
  res.type("html");
  res.end(ruruHTML({ endpoint: "/graphql" }));
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}/graphql`);
  console.log(`GraphiQL IDE available at http://localhost:${PORT}/`);
});
