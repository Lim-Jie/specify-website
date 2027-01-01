type TokenKind = "keyword" | "string" | "comment";
export type Token = string | { kind: TokenKind; text: string };
export type SetupSnippet = { id: string; label: string; code: Token[] };

const token = (kind: TokenKind) => (text: string) => ({ kind, text });
const keyword = token("keyword");
const string = token("string");
const comment = token("comment");

// From the READMEs of packages/assistant and packages/mcp in the product.
export const setupSnippets: SetupSnippet[] = [
  {
    id: "react",
    label: "React",
    code: [
      comment("// npm install specify-ai"),
      "\n",
      keyword("import"),
      " { Specify } ",
      keyword("from"),
      " ",
      string('"specify-ai/react"'),
      ";\n\n",
      keyword("export default function"),
      " RootLayout({ children }) {\n  ",
      keyword("return"),
      " (\n    <html lang=",
      string('"en"'),
      ">\n      <body>\n        {children}\n        <Specify\n          projectId=",
      string('"proj_..."'),
      "\n          apiOrigin=",
      string('"https://your-dashboard.example.com"'),
      "\n        />\n      </body>\n    </html>\n  );\n}",
    ],
  },
  {
    id: "script",
    label: "Script tag",
    code: [
      comment("<!-- No install. Your dashboard serves the file. -->"),
      "\n<script\n  src=",
      string('"https://your-dashboard.example.com/specify.js"'),
      "\n  data-project-id=",
      string('"proj_..."'),
      "\n  defer\n></script>\n\n",
      comment("<!-- Then open your site with ?specify -->"),
    ],
  },
  {
    id: "mcp",
    label: "Coding agent",
    code: [
      comment("# In Claude Code, from the root of your project"),
      "\nclaude mcp add specify \\\n  --env SPECIFY_URL=",
      string("https://your-dashboard.example.com"),
      " \\\n  --env SPECIFY_TOKEN=",
      string("specify_agent_xxx"),
      " \\\n  --env SPECIFY_PROJECT=",
      string("proj_xxx"),
      " \\\n  -- node ",
      string("/path/to/specify-ai/packages/mcp/dist/index.mjs"),
      "\n\n",
      comment('# Then ask it\n# "Get all open feedback and fix them"'),
    ],
  },
];
