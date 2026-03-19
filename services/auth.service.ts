import prisma from '../prisma'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export const loginService = async (
  name: string,
  email: string,
  password: string,
  role: any
) => {

  let user = await prisma.user.findUnique({
    where: { email }
  })

  // ✅ If user NOT exist → create user
  if (!user) {
    const hashPassword = await bcrypt.hash(password, 10)

    user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashPassword,
        role
      }
    })
  }

  // ✅ If user exists → check password
  else {
    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      throw new Error('Invalid Credentials')
    }
  }

  // ✅ Generate token
  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET as string,
    { expiresIn: '1d' }
  )

  return {
    user: {
      id: user.id,
      name: user.name,
      role: user.role
    },
    token
  }
}