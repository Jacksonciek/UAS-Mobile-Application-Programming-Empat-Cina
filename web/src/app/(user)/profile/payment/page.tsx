import Link from "next/link";

/** The cards are part of the background picture, as on Android. */
export default function Payment() {
  return (
    <div className="h-full overflow-hidden">
      <div className="stretch relative h-[900px] bg-[url(/android/payment.png)]">
        <h1 className="sr-only">Payment Method</h1>
        <Link href="/profile" aria-label="Back" className="absolute top-8 left-9 size-12" />
        <Link href="/profile/payment/new" className="btn-order absolute top-[526px] left-1/2 -translate-x-1/2">Add New Payment</Link>
      </div>
    </div>
  );
}
