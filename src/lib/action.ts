"use server";

import { db } from "@/database/db";
import { comparePassword, hashPassword, sevenDaysInSeconds, signToken } from "./utils";
import { cookies } from "next/headers";

export const createAdminUser = async ({ name, email, password }: { name: string, email: string, password: string }) => {
  const adminEmails = String(process.env.ADMIN_EMAILS).split(",")
  const isAdmin = adminEmails.includes(email);
  
  try {  
    if (!isAdmin) {
      return {
        error: true,
        message: "Error creating account. Please try again later."
      } 
    }
    
    const hashedPassword = await hashPassword(password)
    
    const newUser = await db.query(
      `
      INSERT INTO admins (
        name,
        email,
          password
          )
          VALUES (
            $1,
          $2,
          $3
        )
        RETURNING id
        `,
      [name, email, hashedPassword]
    )
    
    const token = signToken({ id: newUser.rows[0].id });
    (await cookies()).set({
      name: "session",
      value: token,
      httpOnly: true,
      secure: true,
      maxAge: sevenDaysInSeconds
    });
    
    return {
      error: false,
      message: "Admin user created successfully"
    }
  } catch (error) {
    return {
      error: true,
      messsage: error instanceof Error ? error.message : "An error occured. Please try again."
    }
  }
}

export const signInAdminUser = async ({ email, password }: { email: string, password: string }) => {
  const adminEmails = String(process.env.ADMIN_EMAILS).split(",")
  const isAdmin = adminEmails.includes(email);

  try {
    if (!isAdmin) {
      return {
        error: true,
        message: "Error signing in. Please try again later."
      } 
    }

    const { rows } = await db.query("SELECT id, password FROM admins WHERE email = $1",
      [email]
    )

    if (!rows[0].id) {
      return {
        error: true,
        message: "Invalid email or password"
      }         
    }
    
    const passwordsMatch = await comparePassword(password, rows[0].password);
    
    if (!passwordsMatch) {
      return {
        error: true,
        message: "Invalid email or password"
      } 
    }
    
    const token = signToken({ id: rows[0].id });
    (await cookies()).set({
      name: "session",
      value: token,
      httpOnly: true,
      secure: true,
      maxAge: sevenDaysInSeconds
    });
    
    return {
      error: false,
      message: "Admin user signed successfully"
    }
  } catch (error) {
    console.log("Error in log in", error)
    return {
      error: true,
      messsage: error instanceof Error ? error.message : "An error occured. Please try again."
    }
  }
}