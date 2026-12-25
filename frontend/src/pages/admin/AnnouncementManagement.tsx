import ReusableForm from "../../components/admin/ReusableForm";
import AdminLayout from "../../layouts/AdminLayout";

const fields = [
  { name: "title", label: "Title", required: true },
  { name: "category", label: "Category", required: true },
  { name: "status", label: "Status" },
  { name: "description", label: "Description", multiline: true },
];

const headerLabel = "Announcement Management";

export default function ManageAnnouncementsPage() {
  return (
    <AdminLayout
      headerLabel={headerLabel}
      main={<ReusableForm title="Announcements List" imageField fields={fields} />}
    />
  );
}
