import { Lost } from "@dome-demos/kit/ui";
import { demo, mark } from "@/demo";

export default function NotFound() {
  return <Lost demo={demo} mark={mark} line="This page cannot make it tonight." />;
}
