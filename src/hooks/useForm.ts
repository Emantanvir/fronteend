import { useState } from "react";

interface FormData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  bio: string;
}

interface FormErrors {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  bio: string;
}

const initialFormData: FormData = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  bio: "",
};

const initialErrors: FormErrors = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  bio: "",
};

function useForm() {
  const [formData, setFormData] =
    useState<FormData>(initialFormData);

  const [errors, setErrors] =
    useState<FormErrors>(initialErrors);

  const validateField = (
    name: keyof FormData,
    value: string,
  ): string => {
    switch (name) {
      case "fullName":
        if (!value.trim()) {
          return "Full name is required";
        }
        return "";

      case "email":
        if (!value.trim()) {
          return "Email address is required";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          return "Please enter a valid email address";
        }

        return "";

      case "password":
        if (!value) {
          return "Password is required";
        }

        if (value.length < 8) {
          return "Password must be at least 8 characters";
        }

        if (!/[A-Z]/.test(value)) {
          return "Password must contain at least 1 uppercase letter";
        }

        if (!/[0-9]/.test(value)) {
          return "Password must contain at least 1 number";
        }

        if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
          return "Password must contain at least 1 special character";
        }

        return "";

      case "confirmPassword":
        if (!value) {
          return "Please confirm your password";
        }

        if (value !== formData.password) {
          return "Passwords do not match";
        }

        return "";

      case "bio":
        return "";

      default:
        return "";
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleBlur = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;

    const fieldName = name as keyof FormData;
    const error = validateField(fieldName, value);

    setErrors((previous) => ({
      ...previous,
      [fieldName]: error,
    }));
  };

  const validateForm = () => {
    const newErrors: FormErrors = {
      fullName: validateField(
        "fullName",
        formData.fullName,
      ),
      email: validateField("email", formData.email),
      password: validateField(
        "password",
        formData.password,
      ),
      confirmPassword: validateField(
        "confirmPassword",
        formData.confirmPassword,
      ),
      bio: "",
    };

    setErrors(newErrors);

    return !Object.values(newErrors).some(
      (error) => error !== "",
    );
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setErrors(initialErrors);
  };

  return {
    formData,
    errors,
    handleChange,
    handleBlur,
    validateForm,
    resetForm,
  };
}

export default useForm;