import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui";

/** The Android fingerprint step. A browser demo has nothing to check, so a tap continues. */
export default function Biometric() {
  return (
    <main data-status="light" className="grid h-full place-items-center bg-forest">
      <Link href="/home" className="flex flex-col items-center font-bold text-mint">
        <Image src="/logo.png" alt="" width={230} height={142} priority className="mb-5" />
        <Icon name="baseline_fingerprint_24" size={78} h={70} className="mb-3" />
        Tap Here to Login with Biometric or PIN
      </Link>
    </main>
  );
}
