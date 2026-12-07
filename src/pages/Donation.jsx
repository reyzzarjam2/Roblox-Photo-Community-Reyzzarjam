import Page from "../components/ui/Page";
import donation from "../data/donation.json";
import { BUTTON } from "../utils/styles";

const methods = donation.methods.filter((method) => method.url);

export default function Donation() {
  return (
    <Page className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 py-10 md:px-6 md:py-16">
      <section className="flex flex-col gap-4">
        <p className="font-mono text-[12px] font-medium uppercase text-mute">Donation</p>
        <h1 className="text-[32px] font-semibold leading-10 tracking-[-1.28px] text-ink md:text-[48px] md:leading-[48px] md:tracking-[-2.4px]">
          {donation.title}
        </h1>
        <p className="max-w-xl text-[16px] leading-6">{donation.description}</p>
      </section>
      <section className="flex flex-col gap-3">
        <p className="font-mono text-[12px] font-medium uppercase text-mute">Where it goes</p>
        <ul className="flex flex-col gap-2 text-[14px] text-ink">
          {donation.uses.map((use) => (
            <li key={use} className="flex gap-2">
              <span className="text-mute">•</span>
              {use}
            </li>
          ))}
        </ul>
      </section>
      <section className="flex flex-col gap-3">
        <p className="font-mono text-[12px] font-medium uppercase text-mute">Ways to donate</p>
        {methods.length === 0 ? (
          <p className="text-[14px]">Donation links are coming soon.</p>
        ) : (
          <div className="flex flex-col divide-y divide-hairline rounded-lg border border-hairline bg-elevated">
            {methods.map(({ id, label, url, note }) => (
              <div key={id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[14px] font-medium text-ink">{label}</p>
                  <p className="text-[14px] leading-5">{note}</p>
                </div>
                <a href={url} target="_blank" rel="noreferrer" className={`${BUTTON} w-fit border-transparent bg-primary text-on-primary`}>
                  Donate
                </a>
              </div>
            ))}
          </div>
        )}
      </section>
    </Page>
  );
}