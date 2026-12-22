import { useEffect, useState, type FormEvent } from "react";
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField } from "@mui/material";

export type FormField = {
  name: string;
  label: string;
  type?: "text" | "date" | "email" | "number";
  multiline?: boolean;
  required?: boolean;
};

type ReusableFormProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  fields: FormField[];
  imageField?: boolean;
  onSubmit?: (data: FormData) => void;
  values?: Record<string, string>;
  imageUrl?: string;
};

export default function ReusableForm({
  open,
  onClose,
  title,
  fields,
  imageField = false,
  onSubmit,
  values = {},
  imageUrl = "",
}: ReusableFormProps) {
  const [preview, setPreview] = useState(imageUrl);
  useEffect(() => setPreview(imageUrl), [imageUrl, open]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.(new FormData(event.currentTarget));
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {fields.map((field) => <TextField key={field.name} {...field} defaultValue={values[field.name] ?? ""} type={field.type ?? "text"} minRows={field.multiline ? 3 : undefined} slotProps={field.type === "date" ? { inputLabel: { shrink: true } } : undefined} fullWidth />)}
            {imageField && (
              <Button component="label" variant="outlined" sx={{ alignSelf: "flex-start" }}>
                Choose image<input hidden accept="image/*" type="file" name="image" onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) setPreview(URL.createObjectURL(file));
                }} />
              </Button>
            )}
            {preview && <Box component="img" src={preview} alt="Selected image preview" sx={{ width: "100%", maxHeight: 220, objectFit: "contain" }} />}
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">Save</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
