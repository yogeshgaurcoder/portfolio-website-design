import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Yogesh Gaur | Senior Data Analyst — Data, Automation & Insight",
  description: "Portfolio of Yogesh Gaur, Senior Data Analyst specializing in SQL, Python, AWS, Power BI, Tableau, retail analytics, data quality and automation.",
  metadataBase: new URL("https://www.yogeshwar.co.in"),
  openGraph: {
    title: "Yogesh Gaur | Data, Engineered into Decisions",
    description: "Turning complex datasets into reliable insight, automation and business decisions.",
    url: "https://www.yogeshwar.co.in",
    siteName: "Yogesh Gaur Portfolio",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Yogesh Gaur | Senior Data Analyst", description: "Data analytics, engineering and business intelligence." },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
