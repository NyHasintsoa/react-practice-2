import type { InputFieldOptions } from "@/types";

export const SignUpSchema: {
  email: InputFieldOptions;
  fullName: InputFieldOptions;
  password: InputFieldOptions;
  confirmPassword: InputFieldOptions;
} = {
  email: {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "Adresse email",
  },
  fullName: {
    name: "fullname",
    label: "Nom Complet",
    type: "text",
    placeholder: "Nom Complet",
  },
  password: {
    name: "password",
    label: "Mot de passe",
    type: "password",
    placeholder: "Mot de Passe",
  },
  confirmPassword: {
    name: "confirmPassword",
    label: "Confirmation",
    type: "password",
    placeholder: "Confirmation",
  },
};
