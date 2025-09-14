"use client"

import Link from "next/link"
import { useState, useMemo, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Eye, Edit, Trash2, Plus, Download } from "lucide-react"
import { studentStorage, type StudentData } from "@/lib/student-storage"

interface StudentsTableProps {
  searchQuery: string
}

export function StudentsTable({ searchQuery }: StudentsTableProps) {
  const [selectedStudent, setSelectedStudent] = useState<StudentData | null>(null)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [students, setStudents] = useState<StudentData[]>([])

  useEffect(() => {
    const loadStudents = () => {
      const allStudents = studentStorage.getAllStudents()
      setStudents(allStudents)
    }

    loadStudents()
    // Refresh every 2 seconds to show new registrations
    const interval = setInterval(loadStudents, 2000)
    return () => clearInterval(interval)
  }, [])

  const filteredStudents = useMemo(() => {
    if (!searchQuery) return students

    return students.filter(
      (student) =>
        student.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.lrn.includes(searchQuery) ||
        student.rfid.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.schoolName.toLowerCase().includes(searchQuery.toLowerCase()),
    )
  }, [students, searchQuery])

  const handleView = (student: StudentData) => {
    setSelectedStudent(student)
    setIsViewDialogOpen(true)
  }

  const handleEdit = (student: StudentData) => {
    setSelectedStudent(student)
    setIsEditDialogOpen(true)
  }

  const handleDelete = (student: StudentData) => {
    if (confirm(`Are you sure you want to delete ${student.fullName}?`)) {
      const deleted = studentStorage.deleteStudent(student.rfid)
      if (deleted) {
        setStudents(studentStorage.getAllStudents())
        console.log("[v0] Student deleted successfully")
      }
    }
  }

  const handleSaveEdit = () => {
    if (!selectedStudent) return

    const nameInput = document.getElementById("edit-name") as HTMLInputElement
    const lrnInput = document.getElementById("edit-lrn") as HTMLInputElement
    const schoolInput = document.getElementById("edit-school") as HTMLInputElement
    const contactInput = document.getElementById("edit-contact") as HTMLInputElement

    const updates = {
      fullName: nameInput.value,
      lrn: lrnInput.value,
      schoolName: schoolInput.value,
      emergencyContact: contactInput.value,
    }

    studentStorage.updateStudent(selectedStudent.rfid, updates)
    setStudents(studentStorage.getAllStudents())
    setIsEditDialogOpen(false)
    console.log("[v0] Student updated successfully")
  }

  const exportData = () => {
    const csvContent = [
      ["RFID", "Name", "LRN", "School", "Emergency Contact", "Registered Date"],
      ...students.map((s) => [s.rfid, s.fullName, s.lrn, s.schoolName, s.emergencyContact, s.registeredDate]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "students.csv"
    a.click()
    console.log("[v0] Student data exported")
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <span>Students ({filteredStudents.length})</span>
          </CardTitle>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" onClick={exportData}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Link href="/register">
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Student
              </Button>
            </Link>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>RFID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>LRN</TableHead>
                <TableHead>School</TableHead>
                <TableHead>Registered Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student) => (
                <TableRow key={student.rfid}>
                  <TableCell className="font-mono text-sm">{student.rfid}</TableCell>
                  <TableCell className="font-medium">{student.fullName}</TableCell>
                  <TableCell>{student.lrn}</TableCell>
                  <TableCell className="max-w-[200px] truncate">{student.schoolName}</TableCell>
                  <TableCell>{new Date(student.registeredDate).toLocaleDateString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end space-x-1">
                      <Button variant="ghost" size="sm" onClick={() => handleView(student)}>
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(student)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(student)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {filteredStudents.length === 0 && (
          <div className="text-center py-8 text-slate-500">
            {students.length === 0 ? "No students registered yet." : "No students found matching your search criteria."}
          </div>
        )}

        {/* View Student Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Student Details</DialogTitle>
            </DialogHeader>
            {selectedStudent && (
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label className="text-sm text-slate-600">Full Name</Label>
                    <p className="font-medium">{selectedStudent.fullName}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-slate-600">LRN</Label>
                    <p className="font-medium">{selectedStudent.lrn}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-slate-600">RFID</Label>
                    <p className="font-mono text-sm">{selectedStudent.rfid}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-slate-600">Registered Date</Label>
                    <p className="font-medium">{new Date(selectedStudent.registeredDate).toLocaleDateString()}</p>
                  </div>
                  <div className="md:col-span-2">
                    <Label className="text-sm text-slate-600">School Name</Label>
                    <p className="font-medium">{selectedStudent.schoolName}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-slate-600">Emergency Contact</Label>
                    <p className="font-medium">{selectedStudent.emergencyContact}</p>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Edit Student Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Student</DialogTitle>
            </DialogHeader>
            {selectedStudent && (
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="edit-name">Full Name</Label>
                    <Input id="edit-name" defaultValue={selectedStudent.fullName} />
                  </div>
                  <div>
                    <Label htmlFor="edit-lrn">LRN</Label>
                    <Input id="edit-lrn" defaultValue={selectedStudent.lrn} />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="edit-school">School Name</Label>
                    <Input id="edit-school" defaultValue={selectedStudent.schoolName} />
                  </div>
                  <div>
                    <Label htmlFor="edit-contact">Emergency Contact</Label>
                    <Input id="edit-contact" defaultValue={selectedStudent.emergencyContact} />
                  </div>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSaveEdit}>Save Changes</Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}
