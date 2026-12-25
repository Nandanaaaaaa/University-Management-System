import { Box, Button } from "@mui/material";

const languages = [
  { label: "日本語", code: "ja" },
  { label: "English", code: "en" },
  { label: "한국", code: "ko" },
  { label: "中文(简)", code: "zh-CN" },
  { label: "中文(繁)", code: "zh-TW" },
  { label: "Русский", code: "ru" },
];

export default function LanguageSelector() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: 1,
        width: "100%",
        p: 1,
        boxSizing: "border-box",
        bgcolor: "#d9edf5",
      }}
    >
      {languages.map((language) => (
        <Button
          key={language.code}
          variant="contained"
          sx={{
            minWidth: 0,
            height: 45,
            fontSize: 12,
            bgcolor: "#aaa",
            color: "white",
            "&:hover": {
              bgcolor: "#888",
            },
          }}
        >
          {language.label}
        </Button>
      ))}
    </Box>
  );
}
