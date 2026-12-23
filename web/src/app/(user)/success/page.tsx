import Image from "next/image";
import Link from "next/link";

export default function Success() {
  return (
    <main className="flex h-full flex-col items-center justify-center bg-[#fafafa]">
      <h1 className="mb-5 text-3xl text-ink">Payment Success</h1>
      <Image src="/success.png" alt="" width={200} height={200} priority className="mb-5 size-[200px]" />
      <Link href="/home" className="btn-order mt-2.5">Back to Home</Link>
    </main>
  );
}
