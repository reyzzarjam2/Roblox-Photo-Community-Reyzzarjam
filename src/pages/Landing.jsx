import { Link } from "react-router-dom";
import Page from "../components/ui/Page";
import Showcase from "../components/ui/Showcase";
import PersonCard from "../components/ui/PersonCard";
import Icon from "../components/ui/Icon";
import faq from "../data/faq.json";
import community from "../data/community.json";
import { people } from "../utils/people";

const BUTTON = "inline-flex h-10 items-center rounded-md border px-[14px] text-[16px] font-medium";
const ABOUT = [
  { title: "Captured on Roblox", text: "Every photo is taken inside a Roblox game." },
  { title: "Grouped by game", text: "Each game keeps its own set of photos you can filter." },
  { title: "Tagged with players", text: "See by name who joined each shot." },
];

export default function Landing() {

  return (
    <Page className="mx-auto flex w-full max-w-4xl flex-col gap-12 px-4 py-10 md:px-6 md:py-16">
      <section className="flex flex-col gap-4">
        <p className="font-mono text-[12px] font-medium uppercase text-mute">Welcome</p>
        <h1 className="text-[32px] font-semibold leading-10 tracking-[-1.28px] text-ink md:text-[48px] md:leading-[48px] md:tracking-[-2.4px]">
          Every photo, straight from Roblox.
        </h1>
        <p className="max-w-xl text-[16px] leading-6">Browse the latest shot below or open the full gallery and filter by game.</p>
        <div className="flex flex-wrap gap-2">
          <a href="#featured" className={`${BUTTON} border-transparent bg-primary text-on-primary`}>
            Get Started
          </a>
          <Link to="/photos" className={`${BUTTON} border-hairline bg-canvas text-ink hover:bg-hover`}>
            View all photos on Roblox
          </Link>
        </div>
      </section>
      <Showcase />
      <section className="flex flex-col gap-4">
        <p className="font-mono text-[12px] font-medium uppercase text-mute">About</p>
        <h2 className="text-[24px] font-semibold leading-8 tracking-[-0.96px] text-ink">All photos come from Roblox.</h2>
        <p className="max-w-xl text-[16px] leading-6">
          Every shot here was captured inside a Roblox game. Photos are grouped by game, tagged with the players who joined, and dated when they were added.
        </p>
        <div className="grid gap-3 md:grid-cols-3">
          {ABOUT.map(({ title, text }) => (
            <div key={title} className="rounded-lg border border-hairline bg-elevated p-4">
              <p className="text-[14px] font-medium text-ink">{title}</p>
              <p className="mt-1 text-[14px] leading-5">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-4">
        <p className="font-mono text-[12px] font-medium uppercase text-mute">Participants</p>
        <h2 className="text-[24px] font-semibold leading-8 tracking-[-0.96px] text-ink">The players behind the photos.</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {people.map((person) => (
            <PersonCard key={person.id} person={person} />
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-4">
        <p className="font-mono text-[12px] font-medium uppercase text-mute">FAQ</p>
        <h2 className="text-[24px] font-semibold leading-8 tracking-[-0.96px] text-ink">Frequently asked questions.</h2>
        <div className="flex flex-col gap-2">
          {faq.map(({ question, answer }) => (
            <details key={question} className="group rounded-lg border border-hairline bg-elevated">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 text-[14px] font-medium text-ink [&::-webkit-details-marker]:hidden">
                {question}
                <span className="shrink-0 text-mute group-open:rotate-180">
                  <Icon name="chevron" size={16} />
                </span>
              </summary>
              <p className="px-4 pb-4 text-[14px] leading-5">{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-4">
        <p className="font-mono text-[12px] font-medium uppercase text-mute">Community</p>
        <h2 className="text-[24px] font-semibold leading-8 tracking-[-0.96px] text-ink">{community.title}</h2>
        <p className="max-w-xl text-[16px] leading-6">{community.description}</p>
        <p className="text-[14px] font-medium text-ink">{community.stepsIntro}</p>
        <ol className="grid gap-3 md:grid-cols-3">
          {community.steps.map(({ title, text }, index) => (
            <li key={title} className="flex flex-col gap-3 rounded-lg border border-hairline bg-elevated p-4">
              <span className="grid h-8 w-8 place-items-center rounded-md border border-hairline-strong bg-hover font-mono text-[14px] text-ink">
                {index + 1}
              </span>
              <div>
                <p className="text-[14px] font-medium text-ink">{title}</p>
                <p className="mt-1 text-[14px] leading-5">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap items-center gap-3">
          <a href={community.invite} target="_blank" rel="noreferrer" className={`${BUTTON} border-transparent bg-primary text-on-primary`}>
            Join Discord
          </a>
          <span className="font-mono text-[12px] text-mute">{community.invite.replace("https://", "")}</span>
        </div>
      </section>
    </Page>
  );
}