import { FrontDoor } from "@/components/front-door";
import { Practice } from "@/components/practice";
import { session } from "@/lib/session";

export default async function Page() {
  const who = await session();
  // The key starts each person with an empty screen.
  return who ? <Practice key={who.person.sub} person={who.person} /> : <FrontDoor />;
}
