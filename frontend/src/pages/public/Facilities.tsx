import { Stack } from "@mui/material";

import ImageDisplay from "../../components/common/ImageDisplay";
import NavigationButtons from "../../components/common/NavigationButtons";
import LanguageSelector from "../../components/common/LanguageSelector";
import Header from "../../components/common/Header";

const navigationItems = [
  { label: "Homepage", path: "/" },
  { label: "Announcements", path: "/announcements" },
  { label: "Departments", path: "/departments" },
];

export default function Facilities() {
  return (
    <Stack spacing={7}>
      <Header label="Campus Facilities" />
      <Stack
        direction={{
          //xs: "column",
          md: "row",
        }} /* xs- in small screen/phone button and image stack follow column direction.else row direction ie; horizontal in medium screens */
        spacing={2} /* space between imageslider and button stack */
        sx={{
          px: 2,
          alignItems: "flex-start",
        }}
      >
        <ImageDisplay image="/images/map.jpg" alt="campus map" />

        <Stack spacing={4} direction={"column"}>
          <NavigationButtons items={navigationItems} />
          <LanguageSelector />
        </Stack>
      </Stack>
    </Stack>
  );
}
