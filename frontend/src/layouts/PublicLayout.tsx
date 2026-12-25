import { Stack, Box } from "@mui/material";

import LanguageSelector from "../components/public/LanguageSelector";
import ImageCarousel from "../components/public/ImageCarousel";
import ImageDisplay from "../components/public/ImageDisplay";
import NavigationButtons from "../components/common/NavigationButtons";
import Header from "../components/common/Header";
import InformationListingPage from "../components/common/InformationListingPage";
import type { PublicLayoutProps } from "../interfaces/public/PublicLayout";

export default function PublicLayout({
  headerLabel,
  images,
  image,
  alt,
  listingItems,
  navigationItems,
  closePath,
}: PublicLayoutProps) {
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
        {images && <ImageCarousel images={images} alt={alt ?? ""} />}

        {listingItems && (
          <Box sx={{ flex: 1, minWidth: 0, width: "100%", overflowY: "auto" }}>
            <InformationListingPage
              items={listingItems}
              closePath={closePath ?? ""}
            />
          </Box>
        )}

        {image && <ImageDisplay image={image} alt={alt ?? ""} />}
        {/*navigationItems && is for conditional rendering*/}
        <Stack spacing={4} direction={"column"}>
          {navigationItems && <NavigationButtons items={navigationItems} />}
          <LanguageSelector />
        </Stack>
      </Stack>
    </Stack>
  );
}
