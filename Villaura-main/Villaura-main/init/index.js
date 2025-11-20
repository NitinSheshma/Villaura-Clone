const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL="mongodb://localhost:27017/villaura";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});
//_______________________________________________________________
  initData.data=initData.data.map((obj)=>({
    ...obj,
    owner:"6838423e84105f1fa1b1ba07",
  }));
//_________________________________________________________-
  await Listing.insertMany(initData.data);
  console.log("data was initialized");
  mongoose.connection.close();
  console.log("connection closed");
};

initDB();