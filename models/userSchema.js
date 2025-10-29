// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
//   role: { type: String, enum: [ "admin", "operator", "tourist"], default: "tourist" },
//   phone: { type: String, unique: true},       // added phone number
//   location: { type: String },    // added current location
// }, { timestamps: true });

// const User = mongoose.model("User", userSchema);
// export default User;
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["admin", "operator", "tourist"], default: "tourist" },
  phone: { type: String },
  location: { type: String },
  profilePic: { type: String, default: "/profile.webp" },
});

export default mongoose.models.User || mongoose.model("User", userSchema);
