// import { connectDB } from "@/lib/db";
import { connectDB } from "../lib/db";
import { User, userValidation } from "../models/user.model";
// import { User, userValidation } from "@/models/user.model";


const createUser = async (body: unknown) => {
  // Connect DB
  await connectDB();

  // Validate request body
  const validatedData = userValidation.parse(body);

  // Create user
  const user = await User.create(validatedData);

  return user;
};

export default createUser;
