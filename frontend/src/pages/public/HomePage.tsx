import { Stack } from "@mui/material";

import ImageCarousel from "../../components/common/ImageCarousel";
import NavigationButtons from "../../components/common/NavigationButtons";
import LanguageSelector from "../../components/common/LanguageSelector";
import Header from "../../components/common/Header";

// Images used in the slider(sample)
const images = [
  "/images/campus1.jpg",
  "/images/campus2.jpg",
  "/images/campus3.jpg",
];

const navigationItems = [
  { label: "Announcements", path: "/announcements" },
  { label: "Campus facilities", path: "/facilities" },
  { label: "Departments", path: "/departments" },
];
const headerLabel = "University Campus Guide";

export default function HomePage() {
  return (
    <Stack spacing={7}>
      {/*space between image and header */}
      {/* Header */}
      <Header label={headerLabel} />

      {/* Main content */}
      <Stack
        direction={{
          xs: "column",
          md: "row",
        }} /* xs- in small screen/phone button and image stack follow column direction.else row direction ie; horizontal in medium screens */
        spacing={2} /* space between imageslider and button stack */
        sx={{
          px: 2 /* space between button stck and left side of screen */,
          alignItems: "flex-start",
        }}
      >
        <ImageCarousel images={images} alt="University campus" />
        <Stack spacing={4} direction={"column"}>
          <NavigationButtons items={navigationItems} />
          <LanguageSelector />
        </Stack>
      </Stack>
    </Stack>
  );
}
