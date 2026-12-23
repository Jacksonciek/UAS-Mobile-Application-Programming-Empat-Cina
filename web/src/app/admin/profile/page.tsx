import { ProfileView } from "@/components/account";

export default function AdminProfile() {
  return <ProfileView links={[
    { href: "/admin/items", title: "My Items", text: "Change stock and prices" },
    { href: "/admin/settings", title: "Settings", text: "Name, phone, avatar and password" },
  ]} />;
}
