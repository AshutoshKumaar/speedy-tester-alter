export const metadata = {
  title: "Free Typing Practice Online – Touch Typing Drills | Speedy Type",
  description: "Practise typing online for free with home-row, top-row, bottom-row and number drills. Build touch-typing accuracy and track your WPM in your browser.",
  alternates: {
    canonical: "/typing-practice",
  },
  openGraph: {
    images: [{ url: "/og-default.png", width: 1024, height: 1024, alt: "Speedy Type free online typing practice drills" }],
    title: "Free Typing Practice Online – Touch Typing Drills | Speedy Type",
    description: "Practise typing online for free with focused keyboard-row drills. Build touch-typing accuracy and track your WPM in your browser.",
    url: "https://www.speedytypeapp.com/typing-practice",
    type: "website",
  },
  twitter: {
    images: ["/og-default.png"],
    card: "summary_large_image",
    title: "Free Typing Practice Online – Touch Typing Drills | Speedy Type",
    description: "Build touch-typing accuracy with free home-row, top-row, bottom-row and number drills. Practise online and track your WPM.",
  },
};

export default function TypingPracticeLayout({ children }) {
  return children;
}
