import jwt from "jsonwebtoken";

export const isAuth = async (req) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }

  try {
    const tocken = authHeader.split(" ")[1];
    const decoded = jwt.verify(tocken, process.env.JWT_SECRET);
    return { id: decoded.id, role: decoded.role };
  } catch (error) {
    return null;
  }
};
