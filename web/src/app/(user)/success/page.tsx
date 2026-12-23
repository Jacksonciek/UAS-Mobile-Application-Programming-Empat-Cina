import Image from "next/image";
import Link from "next/link";

export default function Success() {
  return (
    <div className="grid justify-items-center gap-6 py-10 text-center">
      <h1 className="text-4xl">Payment Success</h1>
      <Image src="/success.png" alt="" width={238} height={241} priority />
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/home" className="btn">Back to Home</Link>
        <Link href="/history" className="btn-ghost">See my orders</Link>
      </div>
    </div>
  );
}
