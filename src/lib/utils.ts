import jwt from "jsonwebtoken"
import bcrypt from "bcrypt";

export const sevenDaysInSeconds = 60 * 60 * 24 * 7

export const signToken = (payload: { id: string }) => {
  return jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: sevenDaysInSeconds, audience: ["admin"] })
}

export const verifyToken = (token: string) => {
  const result = jwt.verify(token, process.env.JWT_SECRET!, { audience: ["admin"] })

  if (typeof result ===  "object") {
    return result.id as string
  }

  return result
}

export const hashPassword = async (password: string) => {
  const salt = await bcrypt.genSalt(10)
  const hashedValue = await bcrypt.hash(password, salt);

  return hashedValue;
}

export const comparePassword = async (password: string, hashedPassword: string) => {
  return await bcrypt.compare(password, hashedPassword).catch(() => false)
}