import Stack from "@mui/material/Stack";
import ManagementList from "../../components/common/ManagementList";
import Header from "../../../src/components/common/Header.tsx";
import NavigationBar from "../../components/common/NavigationBar.tsx";
import { Box, Button } from "@mui/material";
import { useState } from "react";
import ReusableForm from "../../components/common/ReusableForm";
import InformationPopup from "../../components/common/InformationPopup";

type Announcement = {
  id: number;
  title: string;
  category: string;
  publishedDate: string;
  status: string;
  description: string;
  image: string;
};

export default function ManageAnnouncementsPage() {
  const [formOpen, setFormOpen] = useState(false);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [selected, setSelected] = useState<Announcement | null>(null);
  const [editing, setEditing] = useState<Announcement | null>(null);

  const saveAnnouncement = (data: FormData) => {
    const file = data.get("image");
    const image = file instanceof File && file.size ? URL.createObjectURL(file) : editing?.image ?? "";
    const announcement: Announcement = {
      id: editing?.id ?? Date.now(),
      title: String(data.get("title") ?? ""),
      category: String(data.get("category") ?? ""),
      publishedDate: String(data.get("publishedDate") ?? ""),
      status: String(data.get("status") ?? ""),
      description: String(data.get("description") ?? ""),
      image,
    };
    setAnnouncements((items) => editing ? items.map((item) => item.id === editing.id ? announcement : item) : [...items, announcement]);
    setEditing(null);
  };

  const editAnnouncement = (announcement: Announcement) => {
    setSelected(null);
    setEditing(announcement);
    setFormOpen(true);
  };

  const deleteAnnouncement = (id: number) => {
    setAnnouncements((items) => items.filter((item) => item.id !== id));
    setSelected(null);
    if (editing?.id === id) setEditing(null);
  };

  return (
    <Stack spacing={6}>
      <Stack>
        <Header
          label="Announcement Management"
          backgroundColor="white"
          textColor="#123b91"
        />
        <NavigationBar />
      </Stack>
      <Box
        sx={{
          width: "80%",
          height: "50vh",
          bgcolor: "grey.200",
          alignSelf: "center",
        }}
      >
        <Button
          onClick={() => { setEditing(null); setFormOpen(true); }}
          //
          sx={{
            top: "10%",
            left: 650,
            transform: "translateY(-50%)",
            minWidth: 40,
            height: 50,
            fontSize: 20,
            color: "white",
            bgcolor: "rgba(0,0,0,0.5)",
            "&:hover": {
              bgcolor: "rgba(240, 7, 7, 0.8)",
            },
          }}
        >
          Add+
        </Button>
        <ManagementList
          title="Announcement Management"
          columns={["ID", "Title", "Category", "Published Date", "Status", "Image", "Actions"]}
          rows={announcements.map((item) => [
            item.id,
            <Button key="title" onClick={() => setSelected(item)}>{item.title}</Button>,
            item.category,
            item.publishedDate,
            item.status,
            item.image ? <Box component="img" src={item.image} alt={item.title} sx={{ width: 64, height: 44, objectFit: "cover" }} /> : "",
            <Stack key="actions" direction="row" spacing={1}>
              <Button onClick={() => editAnnouncement(item)}>Edit</Button>
              <Button color="error" onClick={() => deleteAnnouncement(item.id)}>Delete</Button>
            </Stack>,
          ])}
        />
      </Box>
      <ReusableForm
        key={editing?.id ?? "new"}
        open={formOpen}
        onClose={() => { setFormOpen(false); setEditing(null); }}
        title={editing ? "Edit announcement" : "New announcement"}
        imageField
        imageUrl={editing?.image}
        values={editing ? { title: editing.title, category: editing.category, publishedDate: editing.publishedDate, status: editing.status, description: editing.description } : {}}
        onSubmit={saveAnnouncement}
        fields={[
          { name: "title", label: "Title", required: true },
          { name: "category", label: "Category", required: true },
          { name: "publishedDate", label: "Published date", type: "date" },
          { name: "status", label: "Status" },
          { name: "description", label: "Description", multiline: true },
        ]}
      />
      {selected && <InformationPopup open title={selected.title} image={selected.image} description={selected.description} closePath="" onClose={() => setSelected(null)} onEdit={() => editAnnouncement(selected)} onDelete={() => deleteAnnouncement(selected.id)} />}
    </Stack>
  );
}
