import type { Post } from "../types";

// Posts are marked "Draft" until you publish them: change `status` and add a `date`.
export const posts: Post[] = [
  {
    slug: "flutter-form-state-in-long-lists",
    title: "Keeping form state stable in long Flutter lists",
    excerpt: "Why inputs inside a ListView lose their values when you scroll, and three ways to keep them.",
    status: "Draft",
    readTime: "5 min read",
    tags: ["Flutter", "State"],
    cover: "code",
    body: [
      { type: "p", text: "Put a TextField inside a long ListView.builder, type something, scroll it off screen and back, and the value is often gone. The list only builds the rows that are visible, so a row that scrolls away is disposed along with any state it held." },
      { type: "h", text: "Keep the value outside the row" },
      { type: "p", text: "The most reliable fix is to treat each row as a view of data that lives somewhere else: a list of models in your state layer, or a map of TextEditingControllers owned by the parent. The row reads from it when it is rebuilt." },
      { type: "h", text: "Give rows stable keys" },
      { type: "p", text: "When items can be inserted or reordered, use a ValueKey based on the item's id rather than its index. Without it, Flutter can match a row's state to the wrong item." },
      { type: "h", text: "Keep alive only when it is cheap" },
      { type: "p", text: "AutomaticKeepAliveClientMixin stops a row from being disposed. It works for short lists, but it keeps every visited row in memory, so it is the wrong tool for hundreds of items." },
      { type: "list", items: ["Store values in the parent or the state layer", "Key rows by item id", "Use keep-alive sparingly"] },
    ],
  },
  {
    slug: "react-or-flutter-for-a-new-product",
    title: "React or Flutter: picking one for a new product",
    excerpt: "The questions I ask before choosing between a web-first React build and a Flutter app.",
    status: "Draft",
    readTime: "6 min read",
    tags: ["React", "Flutter"],
    cover: "mug",
    body: [
      { type: "p", text: "I work in both, so I get asked which one to start a product with. The answer depends less on the frameworks than on where the users are and what the first version has to do." },
      { type: "h", text: "Where do people first meet the product?" },
      { type: "p", text: "If it is a link shared in a chat or found through search, the web wins: no install, and pages can be indexed. If it is something people open every day on their phone, a Flutter app earns its install." },
      { type: "h", text: "Does it need the device?" },
      { type: "p", text: "Camera scanning, background location, notifications and offline storage are all easier and more dependable in a Flutter app than in a browser." },
      { type: "h", text: "Who maintains it?" },
      { type: "p", text: "A team that already ships React will move faster in Next.js. A single small team that needs Android and iOS from one codebase will move faster in Flutter." },
      { type: "list", items: ["Shared links and search: React / Next.js", "Daily phone use or device features: Flutter", "Pick what the team can maintain"] },
    ],
  },
  {
    slug: "dark-interfaces-that-stay-readable",
    title: "Designing dark interfaces that stay readable",
    excerpt: "Contrast, surfaces and accent colour choices that keep a dark UI comfortable to read.",
    status: "Draft",
    readTime: "4 min read",
    tags: ["UI", "CSS"],
    cover: "desk",
    body: [
      { type: "p", text: "A dark interface is not a light one with the colours flipped. Pure white text on pure black glares, and shadows that separate cards on white disappear on black." },
      { type: "h", text: "Lift the background slightly" },
      { type: "p", text: "Start from a near-black with a little warmth, such as #0d0d0d, and make raised surfaces a step lighter instead of relying on shadows." },
      { type: "h", text: "Soften body text" },
      { type: "p", text: "Keep headings white and set long paragraphs in a muted grey. It reduces glare without dropping below comfortable contrast." },
      { type: "h", text: "Use one accent, and use it on purpose" },
      { type: "p", text: "A single light accent, like a pale ash grey, reads clearly on dark backgrounds. Reserve it for actions and highlights so it keeps its meaning." },
      { type: "code", text: ":root {\n  --bg: #0d0d0d;\n  --panel: #161616;\n  --text: #fff;\n  --muted: #b3b3b3;\n  --accent: #c9c9c9;\n}" },
    ],
  },
];

export const findPost = (slug: string) => posts.find((p) => p.slug === slug);
