import type { InputFieldOptions } from "@/types";
import z, { ZodObject } from "zod";

export const ProfileUpdateSchema: {
  firstName: InputFieldOptions;
  lastName: InputFieldOptions;
  phone: InputFieldOptions;
  schema: ZodObject;
} = {
  firstName: {
    label: "First Name",
    name: "firstname",
    type: "text",
  },
  lastName: {
    label: "Last Name",
    name: "lastname",
    type: "text",
  },
  phone: {
    label: "Phone Number",
    name: "phone",
    type: "text",
  },
  schema: z.object({
    firstname: z.string().min(2),
    lastname: z.string().min(2),
    phone: z.string().min(2),
  }),
};
