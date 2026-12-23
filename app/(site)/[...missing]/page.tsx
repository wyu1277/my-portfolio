import { notFound } from "next/navigation";

// Any address that does not exist lands here and shows app/(site)/not-found.tsx.
export default function MissingPage() {
  notFound();
}
