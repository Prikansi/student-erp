import prisma from "../../prisma";

export const getDashboardData = async (user: any) => {
  if (user.role === "ADMIN") {
    const totalStudent = await prisma.user.count({ where: { role: "STUDENT" } });
    const totalTeachers = await prisma.user.count({ where: { role: "TEACHER" } });
    const totalParents = await prisma.user.count({ where: { role: "PARENT" } });

    return { role: "ADMIN", data: { totalStudent, totalParents, totalTeachers } };
  }

  if (user.role === "TEACHER") {
    return { role: "TEACHER", data: { classes: 5, students: 120 } };
  }

  if (user.role === "STUDENT") {
    return { role: "STUDENT", data: { attendance: "85%", feesStatus: "Paid" } };
  }

  if (user.role === "PARENT") {
    return { role: "PARENT", data: { children: 1, feesDue: "No" } };
  }

  throw new Error("Invalid role");
};