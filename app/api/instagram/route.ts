import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { username } = await request.json();

    if (!username) {
      return NextResponse.json({ error: "Le nom d'utilisateur est requis" }, { status: 400 });
    }

    const apiKey = process.env.RAPIDAPI_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "La clé RAPIDAPI_KEY n'est pas configurée dans Vercel" }, { status: 500 });
    }

    // Appel direct à votre RapidAPI
    const response = await fetch(`https://instagram-scraper-stable-api.p.rapidapi.com/get_ig_user_posts.php?username_or_url=${encodeURIComponent(username)}`, {
      method: 'GET',
      headers: {
        'x-rapidapi-host': 'instagram-scraper-stable-api.p.rapidapi.com',
        'x-rapidapi-key': apiKey,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json({ error: `Erreur RapidAPI: ${errorText}` }, { status: response.status });
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      profile: data.user || {},
      posts: data.posts || data.items || [],
    });

  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Erreur interne du serveur" }, { status: 500 });
  }
}