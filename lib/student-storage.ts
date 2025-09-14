interface StudentData {
  rfid: string
  fullName: string
  lrn: string
  schoolName: string
  emergencyContact: string
  registeredDate: string
  photoUrl?: string
}

// In-memory storage for students
let studentsDatabase: StudentData[] = []

export const studentStorage = {
  // Add a new student
  addStudent: (studentData: Omit<StudentData, "registeredDate">) => {
    const newStudent: StudentData = {
      ...studentData,
      registeredDate: new Date().toISOString(),
    }

    // Remove existing student with same RFID if exists
    studentsDatabase = studentsDatabase.filter((s) => s.rfid !== studentData.rfid)

    // Add new student
    studentsDatabase.push(newStudent)

    console.log("[v0] Student added to storage:", newStudent)
    return newStudent
  },

  // Get student by RFID
  getStudentByRFID: (rfid: string): StudentData | null => {
    const student = studentsDatabase.find((s) => s.rfid === rfid)
    console.log("[v0] Looking for student with RFID:", rfid, "Found:", !!student)
    return student || null
  },

  // Get all students
  getAllStudents: (): StudentData[] => {
    console.log("[v0] Getting all students, count:", studentsDatabase.length)
    return [...studentsDatabase]
  },

  // Update student
  updateStudent: (rfid: string, updates: Partial<StudentData>): StudentData | null => {
    const index = studentsDatabase.findIndex((s) => s.rfid === rfid)
    if (index === -1) return null

    studentsDatabase[index] = { ...studentsDatabase[index], ...updates }
    console.log("[v0] Student updated:", studentsDatabase[index])
    return studentsDatabase[index]
  },

  // Delete student
  deleteStudent: (rfid: string): boolean => {
    const initialLength = studentsDatabase.length
    studentsDatabase = studentsDatabase.filter((s) => s.rfid !== rfid)
    const deleted = studentsDatabase.length < initialLength
    console.log("[v0] Student deleted:", deleted)
    return deleted
  },

  // Get stats
  getStats: () => {
    return {
      totalStudents: studentsDatabase.length,
      recentRegistrations: studentsDatabase
        .sort((a, b) => new Date(b.registeredDate).getTime() - new Date(a.registeredDate).getTime())
        .slice(0, 5),
    }
  },
}

export type { StudentData }
