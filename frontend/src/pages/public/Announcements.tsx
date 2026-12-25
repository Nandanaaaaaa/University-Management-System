import PublicLayout from "../../layouts/PublicLayout";

const navigationItems = [
  { label: "Homepage", path: "/" },
  { label: "Campus facilities", path: "/facilities" },
  { label: "Departments", path: "/departments" },
];

const announcementItems = [
  {
    id: 1,
    category: "Announcement",
    image: "/images/campus1.jpg",
    title: '"EdgeView 10" is now on sale.',
    description: "Check out our latest announcement.",
  },
  {
    id: 2,
    category: "Announcement",
    image: "/images/2.jpg",
    title: '"EdgeView 5" has been discontinued.',
    description: "Read the latest product update.",
  },
  {
    id: 3,
    category: "Announcement",
    image: "/images/campus3.jpg",
    title: "Important campus announcement.",
    description: "Please check the latest campus information.",
  },
];

const headerLabel = "Departments";

export default function Announcements() {
  return (
    <PublicLayout
      headerLabel={headerLabel}
      alt="University Campus Guide"
      listingItems={announcementItems}
      navigationItems={navigationItems}
    />
  );
}
