import { Box, Stack } from "@mui/material";

import InformationListingPage from "../../components/common/InformationListingPage";
import NavigationButtons from "../../components/common/NavigationButtons";
import LanguageSelector from "../../components/common/LanguageSelector";
import Header from "../../components/common/Header";

const navigationItems = [
  { label: "Homepage", path: "/" },
  { label: "Campus facilities", path: "/facilities" },
  { label: "Departments", path: "/departments" },
];

const announcementItems = [
  {
    id: 1,
    category: "Announcement",
    image: "/images/campus1.jpg",
    title: '"EdgeView 10" is now on sale.',
    description: "Check out our latest announcement.",
  },
  {
    id: 2,
    category: "Announcement",
    image: "/images/2.jpg",
    title: '"EdgeView 5" has been discontinued.',
    description: "Read the latest product update.",
  },
  {
    id: 3,
    category: "Announcement",
    image: "/images/campus3.jpg",
    title: "Important campus announcement.",
    description: "Please check the latest campus information.",
  },
];

export default function Announcements() {
  return (
    <Stack spacing={7} sx={{ width: "100%" }}>
      {/* Header */}
      <Header label="Campus Announcements" />

      {/* Main content */}
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        sx={{
          px: 2,
          alignItems: "flex-start",
        }}
      >
        {/* Announcement cards */}
        <Box sx={{ flex: 1, minWidth: 0, width: "100%", overflowY: "auto" }}>
          <InformationListingPage
            items={announcementItems}
            closePath="/announcements"
          />
        </Box>
        {/* Right sidebar */}
        <Stack spacing={4} direction="column">
          <NavigationButtons items={navigationItems} />
          <LanguageSelector />
        </Stack>
      </Stack>
    </Stack>
  );
}
