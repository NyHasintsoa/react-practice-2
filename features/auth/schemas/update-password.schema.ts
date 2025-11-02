import type { InputFieldOptions } from "@/types";
import type { FieldValues } from "react-hook-form";
import * as yup from "yup";

export const UpdatePasswordSchema: {
  newPassword: InputFieldOptions;
  confirmPassword: InputFieldOptions;
  schema: yup.ObjectSchema<FieldValues, yup.AnyObject, FieldValues, "">;
} = {
  newPassword: {
    label: "Nouveau mot de passe",
    name: "newPassword",
    type: "password",
    placeholder: "••••••••",
  },
  confirmPassword: {
    label: "Confirmation mot de passe",
    name: "confirmPassword",
    type: "password",
    placeholder: "••••••••",
  },
  schema: yup.object({
    newPassword: yup.string().min(6).max(255).required(),
    confirmPassword: yup.string().min(6).max(255).required(),
  }),
};
