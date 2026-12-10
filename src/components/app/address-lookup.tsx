import { Search } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/** The address bar: type a property address and look it up in our records. */
export function AddressLookup({
  initial = "",
  onLookup,
}: {
  initial?: string;
  onLookup: (address: string) => void;
}) {
  const [address, setAddress] = useState(initial);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const typed = address.trim();
    if (typed) onLookup(typed);
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
      <Input
        type="search"
        aria-label="Property address"
        placeholder="Type a property address, e.g. 7500 Main Street"
        className="h-11 bg-card text-base"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <Button type="submit" className="h-11">
        <Search className="size-4" />
        Look up
      </Button>
    </form>
  );
}
