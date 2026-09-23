import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { getStats } from "@/lib/stats";

export function Stats() {
  const stats = getStats();

  return (
    <section aria-label="Key statistics" className="relative border-y border-border bg-surface/40 py-16">
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.05} className="flex flex-col bg-bg p-6">
              <dt className="order-2 mt-2 text-sm font-medium text-fg">{stat.label}</dt>
              <dd className="order-1 text-4xl font-semibold tracking-tight text-cyan">
                <Counter value={stat.value} suffix={stat.suffix} />
              </dd>
              <dd className="order-3 mt-1 text-xs text-muted">{stat.description}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
