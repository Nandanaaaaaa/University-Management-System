import Stack from "@mui/material/Stack";
import Header from "../../components/common/Header";
import NavigationBar from "../../components/common/NavigationBar";
import ReusableForm from "../../components/common/ReusableForm";

export default function ManageAnnouncementsPage() {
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
      <ReusableForm
        title="Announcements List"
        imageField
        fields={[
          { name: "title", label: "Title", required: true },
          { name: "category", label: "Category", required: true },
          { name: "publishedDate", label: "Published Date", type: "date" },
          { name: "status", label: "Status" },
          { name: "description", label: "Description", multiline: true },
        ]}
      />
    </Stack>
  );
}
