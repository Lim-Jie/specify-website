type Question = { question: string; answer: string };

// From the READMEs of the product and of packages/assistant in it.
export const questions: Question[] = [
  {
    question: "Does Specify change my code?",
    answer:
      "No. A change appears only on the assistant’s own copy of the page. Once it is approved, your developers get the specification and decide what ships.",
  },
  {
    question: "Do reviewers need an account?",
    answer:
      "No. They open your site with the link you send them and type their PIN. There is nothing to install.",
  },
  {
    question: "Do they have to speak?",
    answer:
      "No. They can talk to the assistant, type to it, or click anything on the page and leave a comment.",
  },
  {
    question: "Which sites does it work on?",
    answer:
      "Any site you can add a script tag to. There is also an npm package with a React component. It is made for staging sites, and a PIN works only on the domain you set.",
  },
  {
    question: "Which AI does it use?",
    answer:
      "The one you choose. Connect your own API key for Claude, OpenAI, Gemini, Grok, Mistral, DeepSeek or another provider, and that provider bills you.",
  },
  {
    question: "How does a change reach the developers?",
    answer:
      "As a ticket with a picture of before and after and the exact values. It is in your dashboard and can go on to GitHub Issues, Linear, Jira or Trello. Coding agents read it through MCP.",
  },
  {
    question: "What leaves my site?",
    answer:
      "Nothing until somebody types a PIN. A comment then sends a screenshot, a recording of the last moments on the page and technical details to your dashboard. In a conversation, the text of the page also goes to the AI provider you chose. You can mark parts of a page as private to leave them out.",
  },
  {
    question: "Is it free?",
    answer:
      "Specify is open source under AGPL-3.0, so you can run it on your own server or computer for free. You pay your AI provider for what the assistant uses.",
  },
];
