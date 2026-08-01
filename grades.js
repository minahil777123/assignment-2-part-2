// Calculate Average
export function calculateAverage(scores) {
  const total = scores.reduce((sum, score) => sum + score, 0);
  return total / scores.length;
}

// Get Grade
export function getGrade(average) {
  if (average >= 80) {
    return "A";
  } else if (average >= 60) {
    return "B";
  } else if (average >= 50) {
    return "C";
  } else {
    return "F";
  }
}

// Fetch Student Scores
export async function fetchStudentScores(studentId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([70, 75, 78, 75]);
    }, 1000);
  });
}