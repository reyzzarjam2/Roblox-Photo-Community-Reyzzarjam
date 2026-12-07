import { Link } from "react-router-dom";
import Page from "../components/ui/Page";
import community from "../data/community.json";
import { BUTTON } from "../utils/styles";

const POINTS = [
  { title: "Photos", text: "Every shot is taken inside a Roblox game, grouped by game, and dated when it was added." },
  { title: "Players", text: "Each session lists the players who joined, so you can filter the gallery by name." },
  { title: "Badges", text: "Owner and Admin are set by hand. Top 1 to 3 are calculated from the leaderboard." },
  { title: "Requests", text: "Anyone can send photos through the request page and they go straight to the Discord server." },
];

export default function About() {
  return (
    <Page className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 py-10 md:px-6 md:py-16">
      <section className="flex flex-col gap-4">
        <p className="font-mono text-[12px] font-medium uppercase text-mute">About</p>
        <h1 className="text-[32px] font-semibold leading-10 tracking-[-1.28px] text-ink md:text-[48px] md:leading-[48px] md:tracking-[-2.4px]">
          A gallery built by players, for players.
        </h1>
        <p className="max-w-xl text-[16px] leading-6">
          This site collects photos taken in Roblox games with friends. It is built and maintained by Reyzzarjam, who also runs the Discord community around it.
        </p>
      </section>
      <section className="flex flex-col divide-y divide-hairline rounded-lg border border-hairline bg-elevated">
        {POINTS.map(({ title, text }) => (
          <div key={title} className="flex flex-col gap-1 p-4 md:flex-row md:gap-6">
            <p className="w-32 shrink-0 text-[14px] font-medium text-ink">{title}</p>
            <p className="text-[14px] leading-5">{text}</p>
          </div>
        ))}
      </section>
      <div className="flex flex-wrap gap-2">
        <Link to="/request" className={`${BUTTON} border-transparent bg-primary text-on-primary`}>
          Request a photo
        </Link>
        <a href={community.invite} target="_blank" rel="noreferrer" className={`${BUTTON} border-hairline bg-canvas text-ink hover:bg-hover`}>
          Join Discord
        </a>
      </div>
    </Page>
  );
}