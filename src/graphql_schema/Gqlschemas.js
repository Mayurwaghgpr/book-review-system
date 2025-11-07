import { gql } from "apollo-server-express";

const gqlSchemas = gql`
  type User {
    id: ID!
    username: String!
    email: String!
    role: String!
  }

  type Book {
    id: ID!
    title: String!
    author: String!
    description: String
    addedBy: User
    reviews: [Review]
  }

  type Review {
    id: ID!
    rating: Int!
    comment: String!
    user: User
    book: Book
  }

  type loginPlayload {
    token: String!
    user: User!
  }

  type Query {
    getBooks: [Book!]!
    getBook(id: ID!): Book
  }

  type Mutation {
    register(username: String!, email: String!, password: String!): User
    login(email: String!, password: String!): loginPlayload
    addBook(title: String!, author: String!, description: String): Book
    addReview(bookId: ID!, rating: Int!, comment: String!): Review
    deleteReview(id: ID!): String
  }
`;
export default gqlSchemas;
