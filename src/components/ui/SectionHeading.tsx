import { Reveal } from './Reveal';

export function SectionHeading({ id, title, sub, align = 'center', animate = true }: { id?: string; title: string; sub?: string; align?: 'center' | 'left'; /** false → no fade-in */ animate?: boolean }) {
  const centered = align === 'center';
  const Wrapper = animate ? Reveal : 'div';
  return (
    <Wrapper className={`mb-10 sm:mb-12 ${centered ? 'text-center' : ''}`}>
      <div className={`flex items-center gap-4 sm:gap-6 ${centered ? 'justify-center' : ''}`}>
        {centered && <span aria-hidden="true" className="hidden h-[3px] w-16 rounded bg-accent sm:block md:w-24" />}
        {!centered && <span aria-hidden="true" className="h-12 w-1 -skew-x-12 rounded bg-accent" />}
        <h2 id={id} className="display text-4xl sm:text-5xl">
          <span className="metal-text">{title}</span>
        </h2>
        {centered && <span aria-hidden="true" className="hidden h-[3px] w-16 rounded bg-accent sm:block md:w-24" />}
      </div>
      {sub && <p className={`mt-4 text-base text-silver sm:text-lg ${centered ? 'mx-auto max-w-2xl' : 'max-w-md'}`}>{sub}</p>}
    </Wrapper>
  );
}
