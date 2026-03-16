export const metadata = {
  title: 'Les créas de Sabine – Catalogue',
  description: 'Catalogue numérique des créations parfumées',
}

import './globals.css'

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-gray-50 text-gray-900">{children}</body>
    </html>
  )
}
