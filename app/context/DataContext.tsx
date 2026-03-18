"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// 1. Define the shape of a single submission
interface Submission {
  username: string;
  email: string;
  age: number;
}

// 2. Define what the "Store" provides to the rest of the app
interface DataContextType {
  submissions: Submission[];
  addSubmission: (data: Submission) => void;
  updateSubmission: (index: number, data: Submission) => void;
  deleteSubmission: (index: number) => void;
  isLoading: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: React.ReactNode }) => {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 3. Persistent Storage: Load data from LocalStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem("app_submissions");
    if (savedData) {
      try {
        setSubmissions(JSON.parse(savedData));
      } catch (error) {
        console.error("Failed to parse local storage data", error);
      }
    }
    setIsLoading(false);
  }, []);

  // 4. Save to LocalStorage whenever submissions change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("app_submissions", JSON.stringify(submissions));
    }
  }, [submissions, isLoading]);

  // 5. Helper functions to modify the data
  const addSubmission = (data: Submission) => {
    setSubmissions((prev) => [...prev, data]);
  };

  const updateSubmission = (index: number, data: Submission) => {
    setSubmissions((prev) => {
      const updated = [...prev];
      updated[index] = data;
      return updated;
    });
  };

  const deleteSubmission = (index: number) => {
    setSubmissions((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <DataContext.Provider 
      value={{ 
        submissions, 
        addSubmission, 
        updateSubmission, 
        deleteSubmission,
        isLoading 
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

// 6. Custom hook for easy access in your components
export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
};