import { Lost } from "@dome-demos/kit/ui";
import { demo, mark } from "@/demo";

export default function NotFound() {
  return <Lost demo={demo} mark={mark} line="The old concierge promised you this page. There is no such page." />;
}
