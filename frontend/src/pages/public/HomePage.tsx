import PublicLayout from "../../layouts/PublicLayout";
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
    <PublicLayout
      headerLabel={headerLabel}
      images={images}
      alt="University Campus Guide"
      navigationItems={navigationItems}
    />
  );
}
