import { Button, Stack } from "@mui/material";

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
    <Stack
      direction="column"
      spacing={1}
      sx={{
        backgroundColor: "blue.500",
        p: 3,
        flexWrap: "wrap",
        color: "grey.400",
      }}
    >
      {languages.map((language) => (
        <Button key={language.code} variant="contained">
          {language.label}
        </Button>
      ))}
    </Stack>
  );
}
