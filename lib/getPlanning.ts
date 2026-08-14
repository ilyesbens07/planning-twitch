const BIN_ID = process.env.JSONBIN_BIN_ID;
const API_KEY = process.env.JSONBIN_API_KEY;

// Logique déplacée ici depuis app/api/planning/route.ts, pour que page.tsx
// puisse l'appeler directement en mémoire, sans repasser par un fetch HTTP
// vers son propre domaine (c'était la source du bug ECONNREFUSED sur Vercel).
export async function getPlanningData() {
  try {
    const res = await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}/latest`, {
      headers: { 'X-Master-Key': API_KEY || '' },
      next: { revalidate: 60 }
    });

    const data = await res.json();

    // BOUCLIER : Si JSONBin refuse la connexion (mauvaise clé / mauvais ID)
    if (!res.ok) {
      console.log("❌ ERREUR JSONBIN REÇUE :", data);
      return {
        weekOf: "ERREUR : VÉRIFIE TES CLÉS DANS LE .ENV",
        schedule: [] // On renvoie une liste vide pour empêcher l'écran rouge de la mort
      };
    }

    return data.record;
  } catch (error) {
    console.error("❌ ERREUR FATALE getPlanningData :", error);
    return { weekOf: "ERREUR FATALE SERVEUR", schedule: [] };
  }
}
