//describes 1 input field
export interface FormField {
  name: string;
  label: string;
  type?: "text" | "number" | "email";
  multiline?: boolean;
  required?: boolean;
}
//1 saved record ie;after submission
export interface Entry {
  id: number;
  values: Record<string, string>; //map where both key and value are strings
  image: string;
}
//what parent sends to the child(reusable component)
export interface ReusableFormProps {
  title: string;
  fields: FormField[];
  imageField?: boolean;
}
