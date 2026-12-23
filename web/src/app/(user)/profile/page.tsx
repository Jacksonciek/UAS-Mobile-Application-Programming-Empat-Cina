import { ProfileView } from "@/components/account";

export default function Profile() {
  return <ProfileView links={[
    { href: "/history", title: "My Orders", text: "What you ordered and paid" },
    { href: "/profile/shipping", title: "Shipping Addresses", text: "Where your food goes" },
    { href: "/profile/payment", title: "Payment Method", text: "Your default at checkout" },
    { href: "/profile/reviews", title: "My Reviews", text: "What you thought of the food" },
    { href: "/settings", title: "Settings", text: "Name, phone, avatar and password" },
  ]} />;
}
