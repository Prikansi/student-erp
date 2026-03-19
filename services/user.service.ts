import { PrismaClient, User } from "@prisma/client";
const prisma = new PrismaClient();

//  Get All user

export const getUsers = async (query: any) => {
  const { role, search } = query;

  return await prisma.user.findMany({
    where: {
      ...(role && { role }),
      ...(search && {
        OR: [{ name: { contains: search } }, { email: { contains: search } }],
      }),
    },
  });
};

//get single user

export const getSingleUser = async (id: number): Promise<User | null> => {
  return await prisma.user.findUnique({
    where: { id },
  });
};

//update user
export const updateUser = async (
  id: number,
  data: Partial<User>,
): Promise<User> => {
  return await prisma.user.update({
    where: { id },
    data,
  });
};

//delete user

export const deleteUser = async (id: number): Promise<User> => {
  return await prisma.user.delete({
    where: { id },
  });
};

export const getUsersByRole = async (role: any) => {
  return await prisma.user.findMany({
    where: { role },
  });
};
