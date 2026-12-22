import { DemoFrame } from "@dome-demos/kit/ui";
import { Greenhouse } from "@/greenhouse";
import { demo, mark } from "@/demo";

export default function Page() {
  return (
    <DemoFrame demo={demo} mark={mark}>
      <Greenhouse />
    </DemoFrame>
  );
}
