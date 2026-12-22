import { Button, Stack } from "@mui/material";
import { Link } from "react-router-dom";

type NavigationItem = {
  label: string;
  path: string;
};

type Props = {
  items: NavigationItem[];
};

export default function NavigationButtons({ items }: Props) {
  return (
    <Stack
      spacing={3}
      sx={{
        width: { xs: "100%", md: "500px" },
        flexShrink: 0,
      }}
    >
      {items.map((item) => (
        <Button
          key={item.path}
          variant="contained"
          component={Link}
          to={item.path}
          sx={{
            width: "100%",
            height: 90,
            fontSize: 20,
            boxShadow: 15,
          }}
        >
          {item.label}
        </Button>
      ))}
    </Stack>
  );
}
