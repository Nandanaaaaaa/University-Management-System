import Stack from "@mui/material/Stack";

import Header from "../../../src/components/common/Header.tsx";
import NavigationButtons from "../../components/common/NavigationButtons";
import NavigationBar from "../../components/common/NavigationBar.tsx";

const dashboardItems = [
  { label: "Announcement management", path: "/admin/announcements" },
  { label: "Campus facility management", path: "/admin/facilities" },
  { label: "Department management", path: "/admin/departments" },
  { label: "Homepage management", path: "/admin/departments" },
];

export default function AdminDashboard() {
  return (
    <Stack spacing={20}>
      <Stack>
        <Header
          label="Admin Dashboard"
          backgroundColor="white"
          textColor="#123b91"
        />
        <NavigationBar />
      </Stack>
      <Stack sx={{ alignItems: "center" }}>
        <NavigationButtons
          items={dashboardItems}
          columns={2}
          width="1200px"
          gap={7}
          buttonHeight={120}
        />
      </Stack>
    </Stack>
  );
}
