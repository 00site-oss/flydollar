const paths = {
  home: "M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6",
  send: "M3 11l18-8-8 18-2-8z",
  cards: "M3 5h18v14H3zM3 10h18",
  help: "M9 9a3 3 0 116 0c0 2-3 2-3 5M12 18v.5",
  chevron: "M6 9l6 6 6-6",
  logout: "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9",
  quiz: "M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11",
  rewards: "M12 2l2.4 7.4H22l-6 4.6 2.3 7L12 17.8 5.7 21l2.3-7-6-4.6h7.6z",
  lets: "M4 19V5M4 19h16M8 15l4-4 3 3 5-6",
  start: "M21 12a9 9 0 11-18 0 9 9 0 0118 0zM10 8l6 4-6 4z",
  info: "M21 12a9 9 0 11-18 0 9 9 0 0118 0zM12 11v5M12 8v.01",
  lightbulb: "M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7V17h8v-2.3A7 7 0 0012 2z",
  menu: "M4 6h16M4 12h16M4 18h16",
};

export type IconName = keyof typeof paths;

export default function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={paths[name]} />
    </svg>
  );
}
