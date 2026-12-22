import { DemoApp, FrontDoor } from "@dome-demos/kit/ui";
import { auth } from "@/auth";
import { demo, mark } from "@/demo";

export default async function Page() {
  const who = await auth.session();
  // The key gives each person their own screen.
  return who ? <DemoApp key={who.sub} demo={demo} mark={mark} current={who.sub} name={who.name} /> : <FrontDoor demo={demo} mark={mark} />;
}
