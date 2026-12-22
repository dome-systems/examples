"use client";

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@dome-systems/ds-demos/components";
import { ChevronDown, Dots3Horizontal } from "@dome-systems/ds-demos/icons";
import { base, tutorialUrl } from "./base";
import { Avatar } from "./people";
import type { Demo } from "./types";

/** On a phone, everything in the bar except the guide. */
export function PhoneMenu({ demo, current, name, resetting, onReset }: { demo: Demo; current?: string; name?: string; resetting: boolean; onReset: () => void }) {
  const people = demo.people ?? [];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<button type="button" className="dk-menu" aria-label={name ? `Menu. Signed in as ${name}` : "Menu"} />}>
        {name ? (
          <>
            <Avatar name={name} index={Math.max(0, people.findIndex((p) => p.sub === current))} />
            <ChevronDown aria-hidden="true" />
          </>
        ) : (
          <Dots3Horizontal aria-hidden="true" />
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {people.map((p, i) => (
          <DropdownMenuItem key={p.sub} render={<a href={`${base}/api/auth/sign-in?person=${p.sub}`} aria-current={p.sub === current ? "true" : undefined} />}>
            <span className="dk-menu-person">
              <Avatar name={p.name} index={i} />
              {p.name}
              {p.sub === current && <small>You</small>}
            </span>
          </DropdownMenuItem>
        ))}
        {people.length > 0 && <DropdownMenuSeparator />}
        <DropdownMenuItem render={<a href={tutorialUrl(demo)} target="_blank" rel="noreferrer" />}>Tutorial</DropdownMenuItem>
        <DropdownMenuItem disabled={resetting} onClick={onReset}>
          Reset demo
        </DropdownMenuItem>
        {current && <DropdownMenuItem render={<a href={`${base}/api/auth/sign-out`} />}>Sign out</DropdownMenuItem>}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
