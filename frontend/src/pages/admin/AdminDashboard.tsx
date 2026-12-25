import Stack from "@mui/material/Stack";

import NavigationButtons from "../../components/common/NavigationButtons";
import AdminLayout from "../../layouts/AdminLayout";

const dashboardItems = [
  { label: "Announcement management", path: "/admin/announcements" },
  { label: "Campus facility management", path: "/admin/facilities" },
  { label: "Department management", path: "/admin/departments" },
  { label: "Homepage management", path: "/admin/departments" },
];

export default function AdminDashboard() {
  return (
    <AdminLayout
      headerLabel="Admin Dashboard"
      main={
        <Stack sx={{ alignItems: "center" }}>
          <NavigationButtons
          items={dashboardItems}
          columns={2}
          width="1200px"
          gap={7}
          buttonHeight={120}
          />
        </Stack>
      }
    />
  );
}
