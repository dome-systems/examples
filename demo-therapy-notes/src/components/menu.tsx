"use client";

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@dome-systems/ds-demos/components";
import { ChevronDown } from "@dome-systems/ds-demos/icons";
import { base } from "@/lib/base";
import { CAST, type Person } from "@/lib/people";
import { TUTORIAL } from "@/lib/scenarios";
import { Face } from "./brand";

/** On a phone, everything in the bar except the guide and the tabs. */
export function PhoneMenu({ person, reset, busy, onReset }: { person: Person; reset: string; busy: boolean; onReset: () => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<button type="button" className="menu" aria-label={`Menu. Signed in as ${person.name}`} />}>
        <Face name={person.name} sub={person.sub} />
        <ChevronDown aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {CAST.map((p) => (
          <DropdownMenuItem key={p.sub} render={<a href={`${base}/api/auth/sign-in?person=${p.sub}`} aria-current={p.sub === person.sub ? "true" : undefined} />}>
            <span className="menu-person">
              <Face name={p.name} sub={p.sub} />
              {p.name}
              <small>{p.sub === person.sub ? "You" : p.title}</small>
            </span>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<a href={TUTORIAL} target="_blank" rel="noreferrer" />}>Tutorial</DropdownMenuItem>
        <DropdownMenuItem disabled={busy} onClick={onReset}>
          {reset}
        </DropdownMenuItem>
        <DropdownMenuItem render={<a href={`${base}/api/auth/sign-out`} />}>Sign out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
