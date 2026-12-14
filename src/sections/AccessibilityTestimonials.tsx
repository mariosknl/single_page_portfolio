import { Card } from "@/components/Card";
import { SectionHeader } from "@/components/SectionHeader";

type AccessibilityTestimonial = {
  quote: string;
  name: string;
  company: string;
  url: string;
};

const testimonials: AccessibilityTestimonial[] = [
  {
    quote:
      "“Your mini-audit made it clear where we could improve accessibility in our Shopify shop. I really appreciated how practical your suggestions were. We were able to make all three changes ourselves.”",
    name: "Julia",
    company: "Leonito.ch",
    url: "https://leonito.ch/",
  },
];

export const AccessibilityTestimonialsSection = () => {
  return (
    <section className="py-16 lg:py-24" id="accessibility-testimonials">
      <div className="container">
        <SectionHeader
          eyebrow="Accessibility"
          title="What clients say about my accessibility work"
          description="Feedback on accessibility audits."
        />
        <ul className="mt-12 flex list-none flex-wrap justify-center gap-8 p-0 lg:mt-20">
          {testimonials.map((testimonial) => (
            <li
              key={testimonial.url}
              className="flex w-full max-w-sm md:w-[calc((100%-2rem)/2)] md:max-w-none lg:w-[calc((100%-4rem)/3)]"
            >
              <Card className="h-full w-full p-6 md:p-8">
                <figure className="flex h-full flex-col">
                  <blockquote className="flex-1">
                    <p className="text-sm text-white md:text-base">
                      {testimonial.quote}
                    </p>
                  </blockquote>
                  <figcaption className="mt-4 text-sm text-white md:text-base">
                    {testimonial.name},{" "}
                    <a
                      href={testimonial.url}
                      className="font-semibold text-emerald-300 underline decoration-emerald-300/70 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {testimonial.company}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </figcaption>
                </figure>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
