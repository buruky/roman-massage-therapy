import { site } from "@/lib/site";
import { BookButton } from "./BookButton";
import { Button } from "./Button";

/** Book, call and text, always in thumb reach on phones and tablets. */
export function PhoneBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-10 on-dark bg-ink text-white pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="wrap grid grid-cols-[2fr_1fr_1fr] gap-2 py-2">
        <BookButton className="px-2!" />
        <Button href={`tel:${site.phone.tel}`} variant="outline" className="px-2!">Call</Button>
        <Button href={`sms:${site.phone.tel}`} variant="outline" className="px-2!">Text</Button>
      </div>
    </div>
  );
}
