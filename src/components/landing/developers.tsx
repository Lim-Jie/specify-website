import { setupSnippets, type Token } from "@/content/setup-snippets";
import { CodeSample } from "./code-sample";

const facts = [
  {
    title: "Your app stays where it is",
    text: "Install the package on your own staging site.",
  },
  {
    title: "Your code stays yours",
    text: "Proposals never edit it. Your developers decide what ships.",
  },
  {
    title: "Only invited people see it",
    text: "It opens with a link and a PIN. Other visitors see nothing.",
  },
  {
    title: "It fits your tracker",
    text: "GitHub Issues, Linear, Jira and Trello, with alerts in Slack.",
  },
  {
    title: "Open source",
    text: "AGPL-3.0, with the npm package under MIT. Host it yourself or run it on your computer.",
  },
];

const tokenColors = {
  keyword: "text-code-keyword",
  string: "text-code-string",
  comment: "text-code-comment",
};

export function Developers() {
  return (
    <section id="developers" className="py-band">
      <div className="page-width grid items-start gap-x-18 gap-y-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div>
          <h2 className="text-section">Add it to the app you already have.</h2>
          <ul className="mt-7 border-t border-line">
            {facts.map(({ title, text }) => (
              <li key={title} className="border-b border-line py-3.5">
                <b className="block font-heading">{title}</b>
                <span className="text-base text-muted">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <CodeSample
          samples={setupSnippets.map(({ id, label, code }) => ({
            id,
            label,
            code: code.map(highlight),
          }))}
        />
      </div>
    </section>
  );
}

function highlight(token: Token, index: number) {
  if (typeof token === "string") return token;
  return (
    <span key={index} className={tokenColors[token.kind]}>
      {token.text}
    </span>
  );
}
