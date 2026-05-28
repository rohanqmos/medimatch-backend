import bcrypt from 'bcrypt';
import prisma from '../config/prisma';

const SALT_ROUNDS = 10;

export class AuthService {
  static async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, SALT_ROUNDS);
  }

  static async comparePassword(
    plainPassword: string,
    hashedPassword: string
  ): Promise<boolean> {
    return bcrypt.compare(plainPassword, hashedPassword);
  }

  static async findUserByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
      include: { profile: true },
    });
  }

  static async findUserByMobile(mobileNumber: string) {
    return prisma.user.findUnique({
      where: { mobileNumber },
      include: { profile: true },
    });
  }

  static async findUserById(id: string) {
    return prisma.user.findUnique({
      where: { id: Number(id) },
      include: { profile: true },
    });
  }

  static async createUser(data: {
    mobileNumber: string;
    email?: string;
    password: string;
    fullName: string;
  }) {
    const hashedPassword = await this.hashPassword(data.password);
    return prisma.user.create({
      data: {
        mobileNumber: data.mobileNumber,
        email: data.email,
        password: hashedPassword,
        fullName: data.fullName,
      },
      include: { profile: true },
    });
  }
}