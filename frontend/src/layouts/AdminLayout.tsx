import { Stack } from "@mui/material";
import Header from "../components/common/Header";
import type { AdminLayoutProps } from "../interfaces/admin/AdminLayout";
import NavigationBar from "../components/admin/NavigationBar";

export default function AdminLayout({
  headerLabel,
  main,
}: AdminLayoutProps) {
  return (
    <Stack spacing={10}>
      <Stack>
        <Header
          label={headerLabel}
          backgroundColor="white"
          textColor="#123b91"
        />
        {/* Main content */}
        <NavigationBar />
      </Stack>

      {main}
    </Stack>
  );
}
