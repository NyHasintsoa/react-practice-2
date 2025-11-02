import type { InputFieldOptions } from "@/types";
import type { FieldValues } from "react-hook-form";
import * as yup from "yup";

export const SignInSchema: {
  email: InputFieldOptions;
  password: InputFieldOptions;
  rememberMe: InputFieldOptions;
  schema: yup.ObjectSchema<FieldValues, yup.AnyObject, FieldValues, "">;
} = {
  email: {
    name: "email",
    type: "email",
    label: "Adresse email",
  },
  password: {
    name: "password",
    type: "password",
    label: "Mot de passe",
  },
  rememberMe: {
    name: "rememberMe",
    type: "checkbox",
    label: "Se souvenir de moi",
  },
  schema: yup.object({
    email: yup.string().email().required(),
    password: yup.string().min(6).max(255).required(),
    rememberMe: yup.boolean(),
  }),
};
