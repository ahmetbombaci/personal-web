import './globals.css'

export const metadata = {
  title: 'Ahmet Bombaci | Staff Software Engineer & GenAI Consultant',
  description: 'Staff Software Engineer with 15+ years of experience building scalable systems at the intersection of healthcare, compliance, and AI. Currently running AI46, a GenAI consultancy.',
  keywords: 'Software Engineer, GenAI, AI, Healthcare, Kafka, Java, Python, TypeScript, React, AWS, RAG, LLMs, Microservices',
  authors: [{ name: 'Ahmet Bombaci' }],
  openGraph: {
    title: 'Ahmet Bombaci | Staff Software Engineer & GenAI Consultant',
    description: 'Building scalable systems at the intersection of healthcare, compliance, and AI',
    type: 'website',
    locale: 'en_US',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
