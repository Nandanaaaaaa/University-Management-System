import { Box } from "@mui/material";
import InformationCard from "./InformationCard";

type InformationItem = {
  id: number;
  category: string;
  image: string;
  title: string;
  description: string;
};

type InformationListingPageProps = {
  items: InformationItem[];
  clickable?: boolean;
};

export default function InformationListingPage({
  items,
}: InformationListingPageProps) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(4, minmax(0, 1fr))",
        },
        gap: 2.5,
        width: "100%",
        minWidth: 0,
        height: { xs: 400, md: 700 },
        objectFit: "cover",
        borderRadius: 3,
      }}
    >
      {items.map((item) => (
        <InformationCard
          key={item.id}
          category={item.category}
          image={item.image}
          title={item.title}
          description={item.description}
        />
      ))}
    </Box>
  );
}
