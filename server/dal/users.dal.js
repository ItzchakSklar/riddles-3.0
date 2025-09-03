import { config } from "dotenv";
import { MongoClient, Db } from "mongodb";
// import { ObjectId } from "mongodb";
config();

const client = new MongoClient(process.env.DB_CONNECTION);

/**
 * @type {Db | null}
 */
let db = null;

/**
 * @returns {Promise<Db>}
 */

export async function connect() {
  if (!db) {
    await client.connect();
    db = client.db("riddles3");
    console.log("Connected to MongoDB");
  }
  return db;
}

// Given an email, return the user row from the database
export async function getUserByEmailDal(userEmail) {
  try {
    const db = connect();
    const user = await db.collection("users").findOne({ userEmail });
    if (user) return null;
    return user;
  } catch (err) {
    console.log(err);
    return {};
  }
}

// Given an full name, email, password, role  creat a new user , return user new id  if not return -1
export async function addNewUserDal(userName, userEmail, newPassword, roleNew) {
  try {
    const db = await connect();
    const result = await db.collection("users").insertOne({
      fullname: userName,  
      useremail: userEmail,
      password: newPassword,
      role: roleNew,
      createdAt: new Date(),
    });
    return result.insertedId.toString();
  } catch (err) {
    console.log(err);
    return -1;
  }
}
