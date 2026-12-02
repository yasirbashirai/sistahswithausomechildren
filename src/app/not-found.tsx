import { Btn } from "@components/ui";
import { HeartMark } from "@components/logo";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-night px-5 pb-16 pt-40 text-center text-ivory">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.08]">
        <HeartMark className="h-[42rem] w-[42rem]" />
      </div>
      <div className="relative mx-auto max-w-xl">
        <p className="script text-5xl text-rose">Oh sistah,</p>
        <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.95]">We can&apos;t find that page.</h1>
        <p className="mt-5 text-ivory/60">It may have moved. Let&apos;s get you back to the village.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Btn href="/" variant="light">Back home</Btn>
          <Btn href="/resources" variant="outline">Explore resources</Btn>
        </div>
      </div>
    </section>
  );
}
