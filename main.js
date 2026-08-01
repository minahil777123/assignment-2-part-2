import {
  calculateAverage,
  getGrade,
  fetchStudentScores,
} from "./grades.js";

async function showStudentResult() {
  try {
    const scores = await fetchStudentScores(101);

    const average = calculateAverage(scores);

    const grade = getGrade(average);

    console.log(
      `Student 101 — Average: ${average} — Grade: ${grade}`
    );
  } catch (error) {
    console.log("Error fetching student data.");
  }
}

showStudentResult();