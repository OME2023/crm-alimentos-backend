import { prisma } from '../../lib/prisma'
import bcrypt from 'bcryptjs'

export async function loginUser(email: string, password: string) {
  const user = await prisma.user.findUnique({
    where: { email },
    include: { role: true },
  })

  if (!user) {
    throw new Error('Credenciales inválidas')
  }

  const validPassword = await bcrypt.compare(password, user.password)

  if (!validPassword) {
    throw new Error('Credenciales inválidas')
  }

  return user
}
