import ReusableForm from "../../components/admin/ReusableForm";
import AdminLayout from "../../layouts/AdminLayout";

export default function DepartmentManagement() {
  return (
    <AdminLayout
      headerLabel="Department Management"
      main={
        <ReusableForm
          title="Departments List"
          imageField
          fields={[
            { name: "title", label: "Title", required: true },
            { name: "category", label: "Category", required: true },
            { name: "status", label: "Status" },
            { name: "description", label: "Description", multiline: true },
          ]}
        />
      }
    />
  );
}
