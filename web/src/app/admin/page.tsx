import Image from "next/image";

/** On Android this screen is one picture as well. */
export default function AdminHome() {
  return <div className="relative h-full min-h-[700px]"><Image src="/android/home_admin.png" alt="Dashboard of AEON Mall with current income and top sales" fill priority sizes="440px" className="object-fill" /></div>;
}
