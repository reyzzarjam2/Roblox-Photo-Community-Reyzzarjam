import Page from "../components/ui/Page";
import Leaderboard from "../components/ui/Leaderboard";

export default function LeaderboardPage() {
  return (
    <Page className="mx-auto flex w-full max-w-4xl flex-col gap-4 px-4 py-10 md:px-6 md:py-16">
      <p className="font-mono text-[12px] font-medium uppercase text-mute">Leaderboard</p>
      <h1 className="text-[32px] font-semibold leading-10 tracking-[-1.28px] text-ink md:text-[48px] md:leading-[48px] md:tracking-[-2.4px]">
        Who shows up the most.
      </h1>
      <p className="max-w-xl text-[16px] leading-6">
        Ranked from the photos in this gallery. The top 3 in each category earn a badge.
      </p>
      <Leaderboard />
    </Page>
  );
}