import Link from "next/link";
import { PageTop } from "@/components/PageTop";

export default function NotFound() {
  return (
    <PageTop title="This page is not here">
      <Link href="/treatments" className="link mt-8 inline-flex min-h-11 items-center text-lg">
        See massage and facial prices
      </Link>
    </PageTop>
  );
}
