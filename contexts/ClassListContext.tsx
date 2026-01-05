import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ClassList, EnrollmentStatus } from '../types/models';

interface ClassListContextType {
  classLists: ClassList[];
  createClassList: (classList: Omit<ClassList, 'id'>) => Promise<void>;
  readClassLists: () => Promise<ClassList[]>;
  updateClassList: (id: string, updates: Partial<ClassList>) => Promise<void>;
  deleteClassList: (id: string) => Promise<void>;
  getClassListsByIntake: (intakeId: string) => Promise<ClassList[]>;
  enrollStudent: (classListId: string, studentId: string) => Promise<void>;
  unenrollStudent: (classListId: string, studentId: string) => Promise<void>;
  exportClassLists: () => string;
  importClassLists: (jsonString: string) => Promise<void>;
  getTemplates: () => { name: string; capacity?: number; schedule?: string }[];
  createFromTemplate: (templateName: string, intakeId: string) => Promise<void>;
}

const ClassListContext = createContext<ClassListContextType | undefined>(undefined);

export const useClassList = () => {
  const context = useContext(ClassListContext);
  if (!context) throw new Error('useClassList must be used within ClassListProvider');
  return context;
};

interface Props {
  children: ReactNode;
}

export const ClassListProvider: React.FC<Props> = ({ children }) => {
  const [classLists, setClassLists] = useState<ClassList[]>([]);

  const STORAGE_KEY = 'classLists';

  const templates = [
    { name: 'Standard', capacity: 30, schedule: 'Mon-Wed-Fri 9-11 AM' },
    { name: 'Advanced', capacity: 20, schedule: 'Tue-Thu 2-4 PM' },
    { name: 'Remedial', capacity: 25, schedule: 'Sat 10-12 AM' },
  ];

  useEffect(() => {
    const loadClassLists = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          setClassLists(JSON.parse(stored));
        }
      } catch (error) {
        console.error('Failed to load class lists:', error);
      }
    };
    loadClassLists();
  }, []);

  const saveClassLists = async (lists: ClassList[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(lists));
    } catch (error) {
      console.error('Failed to save class lists:', error);
    }
  };

  const createClassList = async (classList: Omit<ClassList, 'id'>) => {
    const newClassList: ClassList = {
      ...classList,
      id: Date.now().toString(), // simple id generation
    };
    const updatedLists = [...classLists, newClassList];
    setClassLists(updatedLists);
    await saveClassLists(updatedLists);
  };

  const readClassLists = async (): Promise<ClassList[]> => {
    return classLists;
  };

  const updateClassList = async (id: string, updates: Partial<ClassList>) => {
    const updatedLists = classLists.map(list =>
      list.id === id ? { ...list, ...updates } : list
    );
    setClassLists(updatedLists);
    await saveClassLists(updatedLists);
  };

  const deleteClassList = async (id: string) => {
    const updatedLists = classLists.filter(list => list.id !== id);
    setClassLists(updatedLists);
    await saveClassLists(updatedLists);
  };

  const getClassListsByIntake = async (intakeId: string): Promise<ClassList[]> => {
    return classLists.filter(list => list.intakeId === intakeId);
  };

  const enrollStudent = async (classListId: string, studentId: string) => {
    const updatedLists = classLists.map(list => {
      if (list.id === classListId) {
        const newEnrollment = {
          studentId,
          enrollmentDate: new Date().toISOString(),
          status: EnrollmentStatus.ENROLLED,
        };
        return {
          ...list,
          studentEnrollments: [...list.studentEnrollments, newEnrollment],
        };
      }
      return list;
    });
    setClassLists(updatedLists);
    await saveClassLists(updatedLists);
  };

  const unenrollStudent = async (classListId: string, studentId: string) => {
    const updatedLists = classLists.map(list => {
      if (list.id === classListId) {
        return {
          ...list,
          studentEnrollments: list.studentEnrollments.filter(enrollment => enrollment.studentId !== studentId),
        };
      }
      return list;
    });
    setClassLists(updatedLists);
    await saveClassLists(updatedLists);
  };

  const exportClassLists = (): string => {
    return JSON.stringify(classLists);
  };

  const importClassLists = async (jsonString: string): Promise<void> => {
    try {
      const importedLists: ClassList[] = JSON.parse(jsonString);
      const mergedMap = new Map<string, ClassList>();
      // Add existing classLists
      classLists.forEach(list => mergedMap.set(list.id, list));
      // Add or overwrite with imported
      importedLists.forEach(list => mergedMap.set(list.id, list));
      const mergedLists = Array.from(mergedMap.values());
      setClassLists(mergedLists);
      await saveClassLists(mergedLists);
    } catch (error) {
      console.error('Failed to import class lists:', error);
      throw error; // or handle as needed
    }
  };

  const getTemplates = () => {
    return templates;
  };

  const createFromTemplate = async (templateName: string, intakeId: string) => {
    const template = templates.find(t => t.name === templateName);
    if (!template) {
      throw new Error(`Template '${templateName}' not found`);
    }
    const newClassList: Omit<ClassList, 'id'> = {
      name: template.name,
      intakeId,
      studentEnrollments: [],
      capacity: template.capacity,
      schedule: template.schedule,
    };
    await createClassList(newClassList);
  };

  const value: ClassListContextType = {
    classLists,
    createClassList,
    readClassLists,
    updateClassList,
    deleteClassList,
    getClassListsByIntake,
    enrollStudent,
    unenrollStudent,
    exportClassLists,
    importClassLists,
    getTemplates,
    createFromTemplate,
  };

  return (
    <ClassListContext.Provider value={value}>
      {children}
    </ClassListContext.Provider>
  );
};