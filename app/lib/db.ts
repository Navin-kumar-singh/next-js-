import mongoose from "mongoose";


const MONGODB_URI = process.env.DATABASE_URL as string;
console.log("this is mongouri",MONGODB_URI)

if (!MONGODB_URI) {
  throw new Error("DATABASE_URL is not defined in .env");
}

export const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) return;

  await mongoose.connect(MONGODB_URI);
};





// import mongoose from "mongoose";

// const MONGODB_URI = process.env.DATABASE_URL;

// console.log("Mongo URI:", MONGODB_URI);

// if (!MONGODB_URI) {
//   throw new Error("DATABASE_URL is not defined");
// }

// export const connectDB = async () => {
//   if (mongoose.connection.readyState >= 1) return;

//   await mongoose.connect(MONGODB_URI);
// };
