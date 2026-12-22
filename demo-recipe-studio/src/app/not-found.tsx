import { Lost } from "@dome-demos/kit/ui";
import { demo, mark } from "@/demo";

export default function NotFound() {
  return <Lost demo={demo} mark={mark} line="We looked in the pantry. This page is not in it." />;
}
