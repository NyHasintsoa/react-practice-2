import type { InputFieldOptions } from "@/types";
import type { FieldValues } from "react-hook-form";
import * as yup from "yup";

export const ForgotPasswordSchema: {
  email: InputFieldOptions;
  schema: yup.ObjectSchema<FieldValues, yup.AnyObject, FieldValues, "">;
} = {
  email: {
    name: "email",
    label: "Adresse email",
    type: "email",
    placeholder: "your.email@example.com",
  },
  schema: yup.object({
    email: yup.string().email().required(),
  }),
};
