import { useState } from "react";
import { Box, Typography } from "@mui/material";
import InformationPopup from "./InformationPopup";

type InformationCardProps = {
  category: string;
  image: string;
  title: string;
  description: string;
  closePath: string;
};

export default function InformationCard({
  category,
  image,
  title,
  description,
  closePath,
}: InformationCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Box
        onClick={() => setOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setOpen(true);
          }
        }}
        sx={{
          position: "relative",
          width: "100%",
          minWidth: 0,
          height: 260,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          borderRadius: 0,
          boxShadow: 3,
          bgcolor: "#d9edf5",
          cursor: "pointer",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            px: 0.6,
            py: 0.5,
            bgcolor:
              category === "Announcement" || category === "Science"
                ? "#c00050"
                : "#ed9900",
            color: "white",
            fontWeight: "bold",
            zIndex: 1,
          }}
        >
          {category}
        </Box>
        <Box
          component="img"
          src={image}
          alt={title}
          sx={{
            width: "100%",
            height: 175,
            objectFit: "cover",
            display: "block",
          }}
        />
        <Box
          sx={{
            flex: 1,
            p: 1.5,
            background: "linear-gradient(#e4f5fa, #b5dce8)",
          }}
        >
          <Typography sx={{ color: "#28648b", fontSize: 16, fontWeight: 500 }}>
            {title}
          </Typography>
          <Typography sx={{ color: "#28648b", fontSize: 13, mt: 0.5 }}>
            {description}
          </Typography>
        </Box>
      </Box>
      {
        <InformationPopup
          open={open}
          onClose={() => setOpen(false)}
          title={title}
          image={image}
          description={description}
          closePath={closePath}
        />
      }
    </>
  );
}
