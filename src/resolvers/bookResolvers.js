import Book from "../models/books.model.js";
import Reviews from "../models/reviews.model.js";

const bookResolvers = {
  Mutation: {
    addBook: async (_, { title, author, description }, { user }) => {
      if (!user) {
        throw new Error("Authentication required");
      }
      const book = await Book.create({
        title,
        author,
        description,
        addedBy: user.id,
      });
      return book;
    },
  },
  Query: {
    getBooks: async () => {
      return await Book.find().populate("addedBy");
    },
    getBook: async (_, { id }) => {
      const book = await Book.findById(id);
      const reviews = await Reviews.find({ $where: { book: book._id } });
      book.reviews = reviews;
      return book;
    },
  },
};
export default bookResolvers;
