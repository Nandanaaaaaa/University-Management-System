import { useState, type FormEvent, type ReactNode } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from "@mui/material";
import ManagementList from "./ManagementList";
import InformationPopup from "./InformationPopup";

export type FormField = {
  name: string;
  label: string;
  type?: "text" | "date" | "email" | "number";
  multiline?: boolean;
  required?: boolean;
};

type Entry = { id: number; values: Record<string, string>; image: string };
type ReusableFormProps = {
  title: string;
  fields: FormField[];
  imageField?: boolean;
};

export default function ReusableForm({
  title,
  fields,
  imageField = false,
}: ReusableFormProps) {
  const [items, setItems] = useState<Entry[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Entry | null>(null);
  const [selected, setSelected] = useState<Entry | null>(null);
  const [preview, setPreview] = useState("");

  const startAdd = () => {
    setEditing(null);
    setPreview("");
    setOpen(true);
  };
  const startEdit = (entry: Entry) => {
    setSelected(null);
    setEditing(entry);
    setPreview(entry.image);
    setOpen(true);
  };
  const closeForm = () => {
    setOpen(false);
    setEditing(null);
    setPreview("");
  };

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const values = Object.fromEntries(
      fields.map((field) => [field.name, String(data.get(field.name) ?? "")]),
    );
    const file = data.get("image");
    const entry = {
      id: editing?.id ?? Date.now(),
      values,
      image:
        file instanceof File && file.size
          ? URL.createObjectURL(file)
          : (editing?.image ?? ""),
    };
    setItems((current) =>
      editing
        ? current.map((item) => (item.id === editing.id ? entry : item))
        : [...current, entry],
    );
    closeForm();
  };

  const remove = (id: number) => {
    setItems((current) => current.filter((item) => item.id !== id));
    setSelected(null);
  };

  const rows: ReactNode[][] = items.map((item) => [
    item.id,
    <Button key="title" onClick={() => setSelected(item)}>
      {item.values[fields[0]?.name] || "View"}
    </Button>,
    ...fields.slice(1).map((field) => item.values[field.name]),
    ...(imageField
      ? [
          item.image ? (
            <Box
              component="img"
              src={item.image}
              alt=""
              sx={{ width: 64, height: 44, objectFit: "cover" }}
            />
          ) : (
            ""
          ),
        ]
      : []),
    <Stack key="actions" direction="row" spacing={1}>
      <Button onClick={() => startEdit(item)}>Edit</Button>
      <Button color="error" onClick={() => remove(item.id)}>
        Delete
      </Button>
    </Stack>,
  ]);

  return (
    <Stack spacing={2}>
      <Box
        sx={{
          width: "80%",
          height: "50vh",
          bgcolor: "grey.200",
          alignSelf: "center",
        }}
      >
        <Button
          variant="contained"
          onClick={startAdd}
          sx={{
            aposition: "absolute", // 2. Takes the button out of normal flow
            top: 30, // 8px from the top edge (use 0 for flush against the edge)
            left: 700,
          }}
        >
          Add+
        </Button>
        <ManagementList
          title={title}
          columns={[
            "ID",
            ...fields.map((field) => field.label),
            ...(imageField ? ["Image"] : []),
            "Actions",
          ]}
          rows={rows}
        />
        <Dialog
          key={editing?.id ?? "new"}
          open={open}
          onClose={closeForm}
          fullWidth
          maxWidth="sm"
        >
          <form onSubmit={save}>
            <DialogTitle>
              {editing ? `Edit ${title}` : `New ${title}`}
            </DialogTitle>
            <DialogContent>
              <Stack spacing={2} sx={{ pt: 1 }}>
                {fields.map((field) => (
                  <TextField
                    key={field.name}
                    name={field.name}
                    label={field.label}
                    type={field.type ?? "text"}
                    defaultValue={editing?.values[field.name] ?? ""}
                    required={field.required}
                    multiline={field.multiline}
                    minRows={field.multiline ? 3 : undefined}
                    slotProps={
                      field.type === "date"
                        ? { inputLabel: { shrink: true } }
                        : undefined
                    }
                    fullWidth
                  />
                ))}
                {imageField && (
                  <Button
                    component="label"
                    variant="outlined"
                    sx={{ alignSelf: "flex-start" }}
                  >
                    Choose image
                    <input
                      hidden
                      type="file"
                      name="image"
                      accept="image/*"
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (file) setPreview(URL.createObjectURL(file));
                      }}
                    />
                  </Button>
                )}
                {preview && (
                  <Box
                    component="img"
                    src={preview}
                    alt="Image preview"
                    sx={{ width: "100%", maxHeight: 220, objectFit: "contain" }}
                  />
                )}
              </Stack>
            </DialogContent>
            <DialogActions>
              <Button onClick={closeForm}>Cancel</Button>
              <Button type="submit" variant="contained">
                Save
              </Button>
            </DialogActions>
          </form>
        </Dialog>
        {selected && (
          <InformationPopup
            open
            title={selected.values[fields[0]?.name] || title}
            image={selected.image}
            description={selected.values.description || ""}
            closePath=""
            onClose={() => setSelected(null)}
            onEdit={() => startEdit(selected)}
            onDelete={() => remove(selected.id)}
          />
        )}
      </Box>
    </Stack>
  );
}
