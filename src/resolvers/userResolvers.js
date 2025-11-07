import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
const userResolvers = {
  Mutation: {
    register: async (_, { username, email, password }) => {
      const hashPass = await bcrypt.hash(password, 10);
      const newUser = await User.create({
        username,
        email,
        password: hashPass,
      });
      return newUser;
    },
    login: async (_, { email, password }) => {
      const exist = await User.findOne({ email });
      if (!exist) {
        throw new Error("User not found");
      }
      const isMatch = bcrypt.compare(password, exist.password);
      if (!isMatch) {
        throw new Error("invalid password");
      }
      const token = jwt.sign(
        { id: exist._id, role: exist.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      return { token, user: exist };
    },
  },
};
export default userResolvers;
