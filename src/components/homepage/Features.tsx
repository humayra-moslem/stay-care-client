import { CalendarDays, HeartHandshake, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: HeartHandshake,
    title: "Care that connects",
    text: "Bring kind people together around a shared mission to care for every stray.",
  },
  {
    icon: CalendarDays,
    title: "Events that matter",
    text: "Discover local meetups, adoption drives, and volunteer opportunities near you.",
  },
  {
    icon: ShieldCheck,
    title: "A safer tomorrow",
    text: "Every small action helps create safer streets and brighter futures for animals.",
  },
];
const Feature = () => {
    return (
        <div>
             <section
        id="features"
        className="border-y border-stone-100 bg-white px-5 py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#e46238]">
              Why StayCare
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#293241] sm:text-4xl">
              Small acts. Big tail wags.
            </h2>
            <p className="mt-4 text-[#687382]">
              A simple way for people who care to find one another and make a
              real difference.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-3xl border border-stone-100 bg-[#fffaf5] p-7 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-100/60"
              >
                <div className="mb-6 flex size-12 items-center justify-center rounded-2xl bg-[#fff0e9] text-[#f27d52]">
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-[#293241]">{title}</h3>
                <p className="mt-3 leading-7 text-[#687382]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
        </div>
    );
};

export default Feature;