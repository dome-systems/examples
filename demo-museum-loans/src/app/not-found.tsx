import { Lost } from "@dome-demos/kit/ui";
import { demo, mark } from "@/demo";

export default function NotFound() {
  return <Lost demo={demo} mark={mark} line="This page may be haunted. It is certainly not here." />;
}
