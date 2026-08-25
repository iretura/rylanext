import './globals.css'

export const metadata = {
  title: 'RYLA Next',
  description: 'What happens after RYLA',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
