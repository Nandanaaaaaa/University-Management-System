import NavigationButtons from "../common/NavigationButtons";

const navigationBarItems = [
  { label: "Dashboard", path: "/admin/dashboard" },
  { label: "Announcement management", path: "/admin/announcements" },
  { label: "Campus facility management", path: "/admin/facilities" },
  { label: "Department management", path: "/admin/departments" },
  { label: "Homepage management", path: "/admin/departments" },
  { label: "Logout", path: "/admin" },
];

export default function NavigationBar() {
  return (
    <NavigationButtons
      items={navigationBarItems}
      columns={navigationBarItems.length}
      buttonColor="#123b91"
      textColor="white"
      buttonHeight={55}
      width="100%"
      gap={0}
      borderRadius={0}
      buttonFontSize={14}
    />
  );
}
