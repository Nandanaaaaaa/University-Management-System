import PublicLayout from "../../layouts/PublicLayout";

const navigationItems = [
  { label: "Homepage", path: "/" },
  { label: "Announcements", path: "/announcements" },
  { label: "Departments", path: "/departments" },
];
const headerLabel = "Campus Facilities";
const image = "/images/map.jpg";

export default function Facilities() {
  return (
    <PublicLayout
      headerLabel={headerLabel}
      image={image}
      alt="University Campus Guide"
      navigationItems={navigationItems}
    />
  );
}
