
const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5001";

// Fetch all students
export async function getStudents() {
  const response = await fetch(`${API_URL}/students`);

  if (!response.ok) {
    throw new Error("Failed to fetch students");
  }

  return response.json();
}

// Add a new student
export async function addStudent(student) {
  const response = await fetch(`${API_URL}/students`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add student");
  }

  return data;
}

// Delete a student
export async function deleteStudent(id) {
  const response = await fetch(`${API_URL}/students/${id}`, {
    method: "DELETE"
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete student");
  }

  return data;
}
