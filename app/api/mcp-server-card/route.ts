export function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://moviekuy.sociosquad.net';

  const serverCard = {
    $schema: 'https://static.modelcontextprotocol.io/schemas/2025-09-16/server-card.schema.json',
    name: 'net.sociosquad.moviekuy',
    title: 'MovieKuy Media Catalog & Stream Index',
    description: 'Catalog metadata and discovery service for movies and TV series on MovieKuy.',
    version: '1.0.0',
    homepage: siteUrl,
    endpoint: `${siteUrl}/api/markdown`,
    transport: {
      type: 'http',
      url: `${siteUrl}/api/markdown`,
    },
    capabilities: {
      resources: {
        subscribe: false,
        listChanged: false,
      },
      tools: {
        listChanged: false,
      },
    },
    contact: {
      email: 'admin@sociosquad.net',
      url: `${siteUrl}/contact`,
    },
  };

  return new Response(JSON.stringify(serverCard, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
