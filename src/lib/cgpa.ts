export type CourseInput = {
  name: string;
  credit: number;
  grade: string;
};

export type CourseWithPoints = CourseInput & {
  points: number;
};

export const gradeOptions = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0] as const;

export function calculateCgpa(courses: CourseInput[]) {
  const normalizedCourses = courses.map((course) => {
    const grade = Number(course.grade);
    const points = grade;

    if (!Number.isFinite(course.credit) || course.credit <= 0) {
      throw new Error("Each course needs a credit greater than zero.");
    }

    if (!Number.isFinite(grade) || grade < 0 || grade > 10) {
      throw new Error(`Unknown grade: ${course.grade}`);
    }

    return {
      name: course.name.trim() || "Course",
      credit: course.credit,
      grade: String(grade),
      points,
    } satisfies CourseWithPoints;
  });

  if (normalizedCourses.length === 0) {
    throw new Error("Add at least one course to calculate CGPA.");
  }

  const totalCredits = normalizedCourses.reduce((sum, course) => sum + course.credit, 0);
  const weightedPoints = normalizedCourses.reduce(
    (sum, course) => sum + course.credit * course.points,
    0,
  );

  return {
    cgpa: Number((weightedPoints / totalCredits).toFixed(2)),
    totalCredits,
    courses: normalizedCourses,
  };
}