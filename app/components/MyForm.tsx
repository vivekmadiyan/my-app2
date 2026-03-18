"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import toast from "react-hot-toast";
import { FiLoader } from "react-icons/fi";
import { useData } from "../context/DataContext";

// 1. Define the Schema Shape for TypeScript
const formSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  age: z.coerce.number().min(18, "Must be at least 18").max(99, "Must be under 100"),
});

type FormData = z.infer<typeof formSchema>;

interface MyFormProps {
  editIndex: number | null;
  onClose: () => void;
}

const MyForm: React.FC<MyFormProps> = ({ editIndex, onClose }) => {
  const { addSubmission, updateSubmission, submissions } = useData();
  const [isPending, setIsPending] = useState(false);

  // 2. Dynamic Validation Logic
  const dynamicSchema = useMemo(() => {
    return formSchema.extend({
      username: formSchema.shape.username.refine((val) => {
        return !submissions.some((entry, index) => 
          entry.username.toLowerCase() === val.toLowerCase() && index !== editIndex
        );
      }, "Username already exists"),
      email: formSchema.shape.email.refine((val) => {
        return !submissions.some((entry, index) => 
          entry.email.toLowerCase() === val.toLowerCase() && index !== editIndex
        );
      }, "Email already exists"),
    });
  }, [submissions, editIndex]);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(dynamicSchema),
    defaultValues: {
      username: "",
      email: "",
      age: 18,
    },
  });

  // 3. Sync Form with context when editIndex changes
  useEffect(() => {
    if (editIndex !== null) {
      const entry = submissions[editIndex];
      if (entry) {
        setValue("username", entry.username);
        setValue("email", entry.email);
        setValue("age", entry.age);
      }
    } else {
      reset({ username: "", email: "", age: 18 });
    }
  }, [editIndex, submissions, setValue, reset]);

 const onSubmit = async (data: FormData) => {
  setIsPending(true);
  await new Promise((res) => setTimeout(res, 600));

  if (editIndex !== null) {
    updateSubmission(editIndex, data);
    toast.success("Entry updated successfully!"); // This covers Update
  } else {
    addSubmission(data);
    toast.success("Entry added successfully!"); // This covers Add
  }

  setIsPending(false);
  onClose();
};

  return (
    <div className="p-6 bg-white rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        {editIndex !== null ? "Edit User" : "Add New User"}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Username Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
          <input
            {...register("username")}
            className={`w-full p-2 border rounded-md outline-none transition-colors ${
              errors.username ? "border-red-500 focus:border-red-500" : "border-gray-300 focus:border-indigo-500"
            }`}
            placeholder="johndoe"
          />
          {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username.message}</p>}
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            {...register("email")}
            type="email"
            className={`w-full p-2 border rounded-md outline-none transition-colors ${
              errors.email ? "border-red-500 focus:border-red-500" : "border-gray-300 focus:border-indigo-500"
            }`}
            placeholder="john@example.com"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        {/* Age Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
          <input
            {...register("age")}
            type="number"
            className={`w-full p-2 border rounded-md outline-none transition-colors ${
              errors.age ? "border-red-500 focus:border-red-500" : "border-gray-300 focus:border-indigo-500"
            }`}
          />
          {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age.message}</p>}
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 bg-gray-100 text-gray-700 p-2.5 rounded-md font-medium hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="flex-1 bg-indigo-600 text-white p-2.5 rounded-md font-medium hover:bg-indigo-700 disabled:bg-indigo-400 transition-colors flex justify-center items-center gap-2"
          >
            {isPending ? <FiLoader className="animate-spin" /> : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MyForm;