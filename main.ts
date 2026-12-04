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
- 1 tsp oil, pinch each salt & garlic powder, black pepper, 1/2 tsp smoked paprika, chilli flakes

Steps
1. Heat pan on medium. Stir oats, 1 egg, half the yogurt, salt, garlic powder and paprika in a mug; rest 2 min to thicken.
2. Meanwhile toast bread in dry pan 1-2 min until crisp. Put on a plate.
3. Add oil and frozen veg to same pan. Fry 2 min until hot and dry; tip onto toast.
4. Pour in oat mix, spread 1cm thick. Cook 3 min until crisp and golden underneath, then flip.
5. Crack 2nd egg on top, cover, cook 2 min until white sets, yolk stays jammy. Slide onto toast, spoon over remaining yogurt, pepper and chilli. Break yolk, eat hot.

Crisp base, jammy yolk, cool tangy yogurt. Washing up: 1 mug, 1 pan.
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
