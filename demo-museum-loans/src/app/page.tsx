import { DemoApp, DemoFrame, FrontDoor } from "@dome-demos/kit/ui";
import { auth } from "@/auth";
import { Decisions } from "@/decisions";
import { demo, mark } from "@/demo";
import { isCurator } from "@/loans";

export default async function Page() {
  const who = await auth.session();
  if (!who) return <FrontDoor demo={demo} mark={mark} />;
  if (!isCurator(who)) return <DemoApp key={who.sub} demo={demo} mark={mark} current={who.sub} name={who.name} />;
  return (
    <DemoFrame demo={demo} mark={mark} current={who.sub} name={who.name}>
      <Decisions name={who.name} />
    </DemoFrame>
  );
}
