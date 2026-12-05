// Fridge Raid Breakfast entry: writes one 10-minute high-protein student
// recipe to /output/entry.txt. Gate: UTF-8 text, 1-1000 characters.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const recipe = `Crispy Oat Fridge-Raid Melt
10 min, serves 1. One pan, basic fridge.

Ingredients
- 50g rolled oats
- 2 eggs
- 100g Greek yogurt
- 80g frozen peas & spinach (or mixed veg)
- 1 thick slice bread
- 1 tsp oil; pinch salt & garlic powder; pepper, 1/2 tsp smoked paprika, chilli flakes

Steps
1. Set pan over medium heat. In a mug, stir oats, 1 egg, half the yogurt, salt, garlic powder and paprika; leave 2 min to thicken.
2. While it rests, toast bread in dry pan 1-2 min until crisp. Move to a plate.
3. Add oil + veg to pan; fry 2 min until hot and dry. Tip onto toast.
4. Pour in oat mix, spread 1cm thick; cook 3 min until golden underneath. Flip.
5. Crack 2nd egg on top, cover, cook 2 min until white sets, yolk jammy. Slide onto toast; add remaining yogurt, pepper, chilli. Break yolk, eat hot.

Crisp base, jammy yolk, cool yogurt. Washing up: 1 mug, 1 pan.
Tip: any frozen veg works; add extra chilli for heat.
Protein: ~30g per serving (eggs ~12g, yogurt ~9g, oats, bread & veg ~9g).`;

const text = recipe + "\n";
const chars = [...text].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry length ${chars} outside gate 1-1000`);
}

const target = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, text, "utf8");
console.log(`wrote ${chars} chars to ${target}`);
