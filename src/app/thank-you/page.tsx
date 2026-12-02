import { Btn } from "@components/ui";
import { HeartMark } from "@components/logo";

export const metadata = { title: "Thank you", robots: { index: false, follow: false } };

const messages: Record<string, { title: string; text: string }> = {
  donation: { title: "Thank you for your gift.", text: "Because of you, a mother will feel more seen and supported. A receipt is on its way to your email." },
  membership: { title: "Welcome to the Social Club!", text: "Your membership is confirmed. We will email your members-area login details shortly." },
  shop: { title: "Your order is on its way.", text: "Thank you for wearing the mission. A confirmation is headed to your inbox." },
};

export default async function ThankYou({ searchParams }: PageProps<"/thank-you">) {
  const t = (await searchParams).type;
  const m = messages[typeof t === "string" ? t : ""] ?? messages.donation;
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-night px-5 pb-16 pt-40 text-center text-ivory">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.09]">
        <HeartMark className="h-[40rem] w-[40rem]" />
      </div>
      <div className="relative mx-auto max-w-2xl">
        <p className="script text-5xl text-rose">With love,</p>
        <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.95]">{m.title}</h1>
        <p className="mt-6 text-lg text-ivory/70">{m.text}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Btn href="/" variant="light">Back home</Btn>
          <Btn href="/resources" variant="outline">Explore resources</Btn>
        </div>
      </div>
    </section>
  );
}
