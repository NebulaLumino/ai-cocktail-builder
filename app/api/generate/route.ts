import { NextRequest, NextResponse } from 'next/server';

let _client: any = null;
async function getClient() {
  if (!_client) {
    const { default: OpenAI } = await import('openai');
    _client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });
  }
  return _client;
}

export async function POST(req: NextRequest) {
  try {
    const { spirit, mood, strength, ingredients } = await req.json();
    const client = await getClient();

    const prompt = `You are an expert craft mixologist and brewmaster. Create a detailed cocktail or craft beer recipe with full flavor profiling for:

**Base Spirit/Type:** ${spirit || 'Vodka'}
**Mood/Vibe:** ${mood || 'Refreshing'}
**Strength:** ${strength || 'Moderate'}
**Available Ingredients:** ${ingredients || 'Use your expert knowledge of classic cocktail ingredients'}

Provide a complete mixology package:

## COCKTAIL NAME & CONCEPT
A creative, evocative name for the drink + 2-sentence concept describing the drinking experience

## FLAVOR PROFILE
Detailed breakdown of:
- **Primary flavor notes:** The dominant taste sensations
- **Secondary notes:** Supporting flavor complexity
- **Aroma:** What you smell on approach
- **Mouthfeel:** Body, texture, carbonation level, burn
- **Finish:** How the taste lingers and evolves
- **Flavor wheel coordinates:** Where it sits on sweet/sour/bitter/umami/salt spectrum

## COMPLETE RECIPE
### Ingredients (with precise measurements)
Use standard cocktail measurements (oz, ml, dashes, drops):
- Primary spirit (specific brand style or category)
- All modifiers and liqueurs
- Fresh ingredients (juices, purees, herbs)
- Bitters and garnishes
- Ice requirements (type and amount)

### Method
Choose and describe the mixing technique:
- Shake & strain
- Stir & strain
- Build in glass
- Rolling/pouring
- Throw/flip
- Muddle specifics

### Glassware
Specific glass type and why it's appropriate ( coupe, rocks, Collins, flute, etc.)

### Garnish
Specific garnish with purpose (aroma, flavor, visual)

## TECHNIQUE DEEP DIVE (for intermediate+ recipes)
- dilution calculations
- shaking/stirring duration for optimal dilution
- fat-washing, fat-rinsing, or infusion notes if relevant
- smoke effects if relevant

## CRAFT BEER VARIANT (if strength suggests beer or if fitting)
If the recipe could be adapted as a beer cocktail or ale infusion, include:
- Beer style suggestion
- How to combine/infuse
- Carbonation adjustment

## PAIRING SUGGESTIONS
- Food pairings (appetizer, main, dessert)
- Music/mood pairing (what vibe does this drink create)
- Occasion suggestions

## DIETARY/MODIFICATION NOTES
- How to make it lower-alcohol
- Non-alcoholic adaptation
- Common allergen notes

Include bartender pro tips for execution. Be precise with measurements.`;

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
