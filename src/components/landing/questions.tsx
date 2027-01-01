import { questions } from "@/content/questions";

export function Questions() {
  return (
    <section
      id="questions"
      className="page-width grid scroll-mt-16 items-start gap-x-18 gap-y-7 pb-band xl:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]"
    >
      <h2 className="text-section">Frequently asked questions.</h2>
      <div className="border-t border-line">
        {questions.map(({ question, answer }) => (
          // Each opens on its own: closing another one above would move the page.
          <details key={question} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-step leading-tight font-semibold [&::-webkit-details-marker]:hidden">
              {question}
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                aria-hidden="true"
                className="shrink-0 text-brand"
              >
                <path d="M2 9h14" />
                <path
                  d="M9 2v14"
                  className="origin-center transition-transform duration-200 group-open:scale-y-0"
                />
              </svg>
            </summary>
            <p className="max-w-[62ch] pr-10 pb-6 text-pretty text-muted">
              {answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
