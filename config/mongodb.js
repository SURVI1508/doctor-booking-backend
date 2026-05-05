import mongoose from "mongoose";

const connectDB = async () => {
  mongoose.connection.on("connected", () => console.log("Database Connected"));
  await mongoose.connect(
    `mongodb://root:856rishav123@demo-db.devloperhemant.com:27019/DocBook?authSource=admin`,
  );
};

export default connectDB;

// Do not use '@' symbol in your databse user's password else it will show an error.
