// All demo content lives here. Replace it with real data when you connect a backend.

export type ViewId = "home" | "dashboard" | "quiz" | "rewards" | "lets" | "start" | "send" | "cards" | "help";

export const user = { name: "demo", initial: "D", balance: "0.0", points: "0.0" };

export const stats = [
  { value: "12", label: "Tasks Done" },
  { value: "$4.50", label: "Earned" },
];

export const cards = [
  {
    title: "Quick tip",
    body: "Complete surveys and offers daily to grow your balance faster. Cash out anytime once you hit the minimum.",
  },
  {
    title: "Recent activity",
    body: "No recent tasks yet. Start a Fun Quiz or check Rewards to begin earning.",
  },
];

export const views: Record<Exclude<ViewId, "home" | "dashboard">, { title: string; items: [string, string][] }> = {
  quiz: { title: "Fun Quiz", items: [["Daily Trivia", "5 pts"], ["Brand Quiz", "10 pts"], ["Quick Poll", "3 pts"]] },
  rewards: { title: "Rewards", items: [["$5 PayPal", "500 pts"], ["$10 Amazon", "1000 pts"], ["$25 Gift Card", "2500 pts"]] },
  lets: { title: "Lets", items: [["Invite Friends", "Earn 50 pts each"], ["Daily Check-in", "5 pts"], ["Share on Social", "10 pts"]] },
  start: { title: "START", items: [["Begin Earning", "Pick a task"], ["Watch Videos", "Easy points"], ["Try Offers", "Higher rewards"]] },
  send: { title: "Send", items: [["Send", "Coming soon"]] },
  cards: { title: "Cards", items: [["Cards", "Coming soon"]] },
  help: { title: "Help", items: [["Help", "Coming soon"]] },
};
