import Reviews from "../models/reviews.model.js";

const reviewResolvers = {
  Mutation: {
    addReview: async (_, { rating, comment, bookId }, { user }) => {
      if (bookId) {
        throw new Error("please provide book id");
      }
      if (!user) {
        throw new Error("Authentication required");
      }
      const review = Reviews.create({
        rating,
        comment,
        book: bookId,
        user: user.id,
      });
      return review;
    },
    deleteReview: async (_, { id }, { user }) => {
      if (!user) throw new Error("Authentication required");
      if (user.role !== "admin") throw new Error("Not authorized");

      await Reviews.findByIdAndDelete(id);
      return "Review deleted successfully";
    },
  },
};

export default reviewResolvers;
