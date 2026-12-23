import { ProfileView } from "@/components/account";

export default function AdminProfile() {
  return <ProfileView mail="/admin/stats" rows={[
    ["/admin/items", "My Orders", "Already have 10 orders"],
    ["/admin/profile/shipping", "My Addresses", ""],
    ["/admin/profile/reviews", "My Reviews", "Reviews for 5 items"],
    ["/admin/settings", "Settings", ""],
  ]} />;
}
