export const metadata = {
  title: 'LinkedAuto — 15 min pour toute ta semaine LinkedIn',
  description: 'Génère automatiquement tes posts LinkedIn à partir de tes sources préférées.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
