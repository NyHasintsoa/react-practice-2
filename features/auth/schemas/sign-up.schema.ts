import type { InputFieldOptions } from "@/types";
import type { FieldValues } from "react-hook-form";
import * as yup from "yup";

export const SignUpSchema: {
  email: InputFieldOptions;
  fullName: InputFieldOptions;
  password: InputFieldOptions;
  confirmPassword: InputFieldOptions;
  agreeTerms: InputFieldOptions;
  schema: yup.ObjectSchema<FieldValues, yup.AnyObject, FieldValues, "">;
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
  agreeTerms: {
    name: "agreeTerms",
    label: "Agree terms",
    type: "checkbox",
  },
  schema: yup.object({
    email: yup.string().required().min(6),
    fullname: yup.string().required().min(6),
    password: yup.string().required().min(6),
    confirmPassword: yup.string().required().min(6),
    agreeTerms: yup
      .boolean()
      .isTrue("Veuillez accepter les termes et conditions"),
  }),
};
