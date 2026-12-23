import { ProfileView } from "@/components/account";

export default function Profile() {
  return <ProfileView mail="/notifications" rows={[
    ["/order", "My Orders", "Already have 10 orders"],
    ["/profile/shipping", "Shipping Addresses", "02 Addresses"],
    ["/profile/payment", "Payment Method", "You have 2 cards"],
    ["/profile/reviews", "My Reviews", "Reviews for 5 items"],
    ["/settings", "Settings", "Notification, Password, FAQ, Contact"],
  ]} />;
}
