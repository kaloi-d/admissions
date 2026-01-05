import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Student } from '../types/models';

interface StudentContextType {
  students: Student[];
  createStudent: (student: Omit<Student, 'id'>) => Promise<void>;
  readStudents: () => Promise<Student[]>;
  updateStudent: (id: string, updates: Partial<Student>) => Promise<void>;
  deleteStudent: (id: string) => Promise<void>;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export const useStudent = () => {
  const context = useContext(StudentContext);
  if (!context) throw new Error('useStudent must be used within StudentProvider');
  return context;
};

interface Props {
  children: ReactNode;
}

export const StudentProvider: React.FC<Props> = ({ children }) => {
  const [students, setStudents] = useState<Student[]>([]);

  const STORAGE_KEY = 'students';

  useEffect(() => {
    const loadStudents = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          setStudents(JSON.parse(stored));
        }
      } catch (error) {
        console.error('Failed to load students:', error);
      }
    };
    loadStudents();
  }, []);

  const saveStudents = async (lists: Student[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(lists));
    } catch (error) {
      console.error('Failed to save students:', error);
    }
  };

  const createStudent = async (student: Omit<Student, 'id'>) => {
    const newStudent: Student = {
      ...student,
      id: Date.now().toString(), // simple id generation
    };
    const updatedLists = [...students, newStudent];
    setStudents(updatedLists);
    await saveStudents(updatedLists);
  };

  const readStudents = async (): Promise<Student[]> => {
    return students;
  };

  const updateStudent = async (id: string, updates: Partial<Student>) => {
    const updatedLists = students.map(student =>
      student.id === id ? { ...student, ...updates } : student
    );
    setStudents(updatedLists);
    await saveStudents(updatedLists);
  };

  const deleteStudent = async (id: string) => {
    const updatedLists = students.filter(student => student.id !== id);
    setStudents(updatedLists);
    await saveStudents(updatedLists);
  };

  const value: StudentContextType = {
    students,
    createStudent,
    readStudents,
    updateStudent,
    deleteStudent,
  };

  return (
    <StudentContext.Provider value={value}>
      {children}
    </StudentContext.Provider>
  );
};