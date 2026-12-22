import { useNavigate } from "react-router-dom";
import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from "@mui/material";

type InformationPopupProps = {
  open: boolean;
  title: string;
  image: string;
  description: string;
  onClose: () => void;
};

export default function InformationPopup({
  open,
  title,
  image,
  description,
  onClose,
}: InformationPopupProps) {
  const navigate = useNavigate();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      onClick={(event) => event.stopPropagation()}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <IconButton
          onClick={() => {
            onClose();
            navigate("/announcements");
          }}
          sx={{ position: "absolute", top: 1, right: 8, fontSize: 50 }}
        >
          ×
        </IconButton>
        <Box
          component="img"
          src={image}
          alt={title}
          sx={{ width: "100%", mb: 2 }}
        />
        <Typography>{description}</Typography>
      </DialogContent>
    </Dialog>
  );
}
