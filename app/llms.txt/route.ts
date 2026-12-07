export function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://moviekuy.sociosquad.net';

  const body = `# MovieKuy

> Platform katalog dan streaming informasi film HD serta serial TV dengan dukungan metadata multibahasa (English & Bahasa Indonesia), filter tahun, negara, dan genre.

## Key Pages
- [Home](${siteUrl}/): Katalog film populer, rilis terbaru, dan serial TV dengan filter tahun dan negara.
- [Advanced Explore](${siteUrl}/explore): Mesin pencari dan filter lanjutan berdasarkan tipe media, genre, tahun rilis, dan kata kunci.
- [About MovieKuy](${siteUrl}/about): Informasi tentang platform, sumber metadata, dan standar layanan MovieKuy Network.
- [Contact](${siteUrl}/contact): Saluran komunikasi resmi pengelola dan dukungan teknis (${siteUrl}/contact | mailto:admin@sociosquad.net).
- [Terms of Service](${siteUrl}/terms): Ketentuan penggunaan layanan platform MovieKuy.
- [DMCA & Privacy Policy](${siteUrl}/dmca): Kebijakan hak cipta, prosedur pemberitahuan DMCA, dan privasi pengunjung.
- [XML Sitemap](${siteUrl}/sitemap.xml): Peta situs dinamis seluruh halaman dan katalog media.
- [MCP Server Card](${siteUrl}/.well-known/mcp/server-card.json): Metadata kapabilitas layanan untuk integrasi AI agent.

## Content Policy
- Search indexing: allowed (search=yes)
- AI model training: disallowed (ai-train=no)
- Contact email: admin@sociosquad.net
`;

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
