import type { ComponentProps } from "react";
import { site } from "@/lib/site";
import { Button } from "./Button";

/** The site's one main action. Booking and payment happen in Jane. */
export function BookButton(props: ComponentProps<typeof Button>) {
  return (
    <Button href={site.bookingUrl} target="_blank" rel="noopener" {...props}>
      Book online<span className="sr-only"> (opens in a new tab)</span>
    </Button>
  );
}
