import Link from "next/link";

export default function NewPayment() {
  return (
    <div className="stretch grid h-full min-h-[640px] place-items-center bg-[url(/android/add_payment.png)]">
      <h1 className="sr-only">Add Payment</h1>
      <Link href="/profile" className="btn mt-[301px] h-[50px] w-[250px] rounded-[30px] bg-forest text-white">Done</Link>
    </div>
  );
}
