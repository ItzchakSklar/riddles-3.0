import { getUserByEmailDal, addNewUserDal } from "../dal/users.dal.js";

// Given an email, return true or false if user exist in database
export async function ChackIfuserExistServices(userEmail) {
  const result = await getUserByEmailDal(userEmail);
  if (result) {
    return true;
  }
  return false;
}

//  Given an email, return user
export async function gatUserServices(userEmail) {
  const user = await getUserByEmailDal(userEmail);
  return user;
}

// Given an full name, email, password, role  creat a new user , return user new id  if not return -1
export async function addNewUserServices(
  userName,
  userEmail,
  newPassword,
  roleNew
) {
  const newId = await addNewUserDal(userName, userEmail, newPassword, roleNew);
  return newId;
}
