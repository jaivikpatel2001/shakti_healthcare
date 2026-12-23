import { Opening } from "@/components/launch/Opening";
import { launch, launchDate } from "@/config/launch";

/** Shown at "/" on the live website until the opening: see proxy.ts. To rehearse it on staging, open /launch?seconds=10. */
export default function LaunchPage() {
  return <Opening at={launch.at} date={launchDate} ceremony={launch.ceremony} rehearsal={launch.preview} />;
}
