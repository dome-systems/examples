import { FrontDoor } from "@dome-demos/kit/ui";
import { ChessApp } from "@/components/ChessApp";
import { demo, mark } from "@/demo";
import { getCurrentUser } from "@/lib/auth";

export default async function Home() {
  const user = await getCurrentUser();
  // The key gives each person their own game.
  return user ? <ChessApp key={user.id} user={user} /> : <FrontDoor demo={demo} mark={mark} />;
}
