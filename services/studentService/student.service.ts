import prisma from "../../prisma";

//Fetch all student dashboard data

export const getStudentDashBoard = async (studentId: number) => {
  //student INfo
  const student = await prisma.user.findUnique({
    where: { id: studentId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });
  if (!student) throw new Error("Student not found");

  //Assignment

  const assignments = await prisma.assignment.findMany({
    where: { studentId },
    select: {
      id: true,
      title: true,
      status: true,
      dueDate: true,
    },
  });

  const attendance = await prisma.attendance.findMany({
    where: { studentId },
    select: {
      date: true,
      status: true, // Present / Absent
    },
  });

    // 4. Grades
  const grades = await prisma.grade.findMany({
    where: { studentId },
    select: {
      course: true,
      score: true,
      maxScore: true,
    },
  });

//     const notifications = await prisma.notification.findMany({
//     where: { studentId },
//     select: {
//       id: true,
//       message: true,
//       read: true,
//       createdAt: true,
//     },
//   });

return {
    student,
    assignments,
    attendance,
    grades,
  };

};
