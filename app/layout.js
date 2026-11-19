import './globals.css'

export const metadata = {
  title: 'Ahmet Bombaci | Senior Software Engineer at Zoro',
  description: 'Senior Software Engineer at Zoro (Grainger) with 15+ years of experience building scalable APIs, data pipelines, and AI-powered applications.',
  keywords: 'Software Engineer, Zoro, Python, Django, FastAPI, TypeScript, PostgreSQL, BigQuery, GCP, Terraform, Airflow, Gemini, GenAI, Healthcare, Kafka, Java, React, AWS, RAG, Microservices',
  authors: [{ name: 'Ahmet Bombaci' }],
  openGraph: {
    title: 'Ahmet Bombaci | Senior Software Engineer at Zoro',
    description: 'Building scalable APIs, data pipelines, and AI-powered tools for e-commerce.',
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
