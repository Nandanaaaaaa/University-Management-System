import { Box, Stack } from "@mui/material";

import InformationListingPage from "../../components/common/InformationListingPage";
import NavigationButtons from "../../components/common/NavigationButtons";
import LanguageSelector from "../../components/common/LanguageSelector";
import Header from "../../components/common/Header";

const navigationItems = [
  { label: "Homepage", path: "/" },
  { label: "Campus facilities", path: "/facilities" },
  { label: "Announcements", path: "/announcements" },
];

const departmentItems = [
  {
    id: 1,
    category: "Science",
    image: "/images/campus1.jpg",
    title: '"Physics',
    description: "Check out our latest announcement.",
  },
  {
    id: 2,
    category: "Science",
    image: "/images/2.jpg",
    title: '"Chemistry',
    description: "Read the latest product update.",
  },
  {
    id: 3,
    category: "Language",
    image: "/images/campus3.jpg",
    title: "English",
    description: "Please check the latest campus information.",
  },
];

export default function Departments() {
  return (
    <Stack spacing={5}>
      <Header label="Departments" />

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        sx={{
          px: 2,
          alignItems: "flex-start",
        }}
      >
        <Box sx={{ flex: 1, minWidth: 0, width: "100%", overflowY: "auto" }}>
          <InformationListingPage
            items={departmentItems}
            closePath="/departments"
          />
        </Box>
        <Stack spacing={4} direction="column">
          <NavigationButtons items={navigationItems} />
          <LanguageSelector />
        </Stack>
      </Stack>
    </Stack>
  );
}
