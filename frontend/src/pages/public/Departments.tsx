import PublicLayout from "../../layouts/PublicLayout";

const navigationItems = [
  { label: "Homepage", path: "/" },
  { label: "Campus facilities", path: "/facilities" },
  { label: "Announcements", path: "/announcements" },
];

const departmentItems = [
  {
    id: 1,
    category: "Science",
    image: "/images/campus1.jpg",
    title: "Physics",
    description: "Check out our latest announcement.",
  },
  {
    id: 2,
    category: "Science",
    image: "/images/2.jpg",
    title: "Chemistry",
    description: "Read the latest product update.",
  },
  {
    id: 3,
    category: "Language",
    image: "/images/campus3.jpg",
    title: "English",
    description: "Please check the latest campus information.",
  },
];

const headerLabel = "Departments";

export default function Departments() {
  return (
    <PublicLayout
      headerLabel={headerLabel}
      alt="University Campus Guide"
      listingItems={departmentItems}
      navigationItems={navigationItems}
    />
  );
}
