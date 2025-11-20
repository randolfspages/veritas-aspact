// app/api/placeholder/[...dimensions]/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { dimensions: string[] } }
) {
  try {
    const dimensions = params.dimensions;
    if (!dimensions || dimensions.length < 2) {
      return new Response('Invalid dimensions', { status: 400 });
    }

    const width = parseInt(dimensions[0]);
    const height = parseInt(dimensions[1]);
    
    if (isNaN(width) || isNaN(height) || width > 2000 || height > 2000) {
      return new Response('Invalid dimensions', { status: 400 });
    }

    // Create a simple SVG placeholder
    const svg = `
      <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#f3f4f6"/>
        <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="14" 
              fill="#9ca3af" text-anchor="middle" dy=".3em">
          ${width}x${height}
        </text>
      </svg>
    `;

    return new Response(svg, {
      headers: {
        'Content-Type': 'image/svg+xml',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (error) {
    return new Response('Error generating placeholder', { status: 500 });
  }
}