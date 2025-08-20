import knex_db from "../../db/db-config.js";
import User from "../models/user.js";

const createUser = async (user) => {
  const { id, firstName, lastName, email, password } = user;
  try {
    const result = await knex_db.raw(
      "INSERT INTO user (id, first_name, last_name, email, password) VALUES (?,?,?,?,?) RETURNING id",
      [id, firstName, lastName, email, password]
    );

    return result[0];
  } catch (error) {
    console.log(error);
    return null;
  }
};

const getUserByEmail = async (email) => {
  try {
    const result = await knex_db.raw("SELECT * FROM user WHERE email = ?", [
      email,
    ]);
    if (result.length > 0) {
      return new User(
        result[0].id,
        result[0].email,
        result[0].first_name,
        result[0].last_name,
        result[0].password,
        result[0].is_admin
      );
    }
  } catch (error) {
    console.error(error);
    return null;
  }
};

const getUserById = async (id) => {
  try {
    const response = await knex_db.raw(
      `SELECT * FROM user WHERE id = ?`,
      [id]
    );

    if (response.length === 0) return null;

    return new User(
      response[0].id,
      response[0].email,
      response[0].first_name,
      response[0].last_name,
      "",
      response[0].is_admin
    );
  } catch (error) {
    console.error(error);
    return null;
  }
};

const getUserByEmailCaseInsensitive = async (email) => {
  try {
    const result = await knex_db.raw(
      "SELECT * FROM user WHERE LOWER(email) = LOWER(?) LIMIT 1",
      [email]
    );
    if (result.length > 0) {
      return new User(
        result[0].id,
        result[0].email,
        result[0].first_name,
        result[0].last_name,
        result[0].password,
        result[0].is_admin
      );
    }
    return null;
  } catch (error) {
    console.error(error);
    return null;
  }
};


const isEmailTaken = async (email) => {
  try {
    const result = await knex_db.raw(
      "SELECT 1 FROM user WHERE LOWER(email) = LOWER(?) LIMIT 1",
      [email]
    );
    return result.length > 0;
  } catch (error) {
    console.error(error);
    return false;
  }
};

export default {
  createUser,
  getUserByEmail,
  getUserById,
  // Add the new functions here
  getUserByEmailCaseInsensitive,
  isEmailTaken,
};
