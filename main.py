"""Brown-butter honey brioche donuts: a beginner-proof recipe."""

from pathlib import Path

RECIPE = """Brown-Butter Honey Brioche Donuts (makes 12)

Why these win: a soft, rich brioche crumb, a shattering honey glaze, and
brown butter in both, so they taste like the bakery case, not the fryer.
Total time about 2 hours 30 minutes, most of it hands-off rising.

Ingredients - dough
- 500 g bread flour, plus more for dusting
- 60 g granulated sugar
- 7 g instant yeast (one packet)
- 5 g fine salt
- 180 ml whole milk, warmed to 38 C (100 F), warm not hot
- 2 large eggs, at room temperature
- 1 tsp vanilla extract
- 80 g unsalted butter, browned and cooled until just warm (see step 1)
- Neutral oil for frying, about 1.5 litres (canola or sunflower)

Ingredients - glaze
- 250 g icing sugar, sifted
- 60 g honey
- 40 g unsalted butter, browned
- 45 ml whole milk, plus 1 tsp more if needed
- 1/4 tsp fine salt
- Optional finish: flaky salt, a pinch per donut

Method
1. Brown the butter. Melt all 120 g butter in a light-coloured pan over
   medium heat, swirling often. In 4-6 minutes the foam subsides, the
   milk solids turn amber and it smells nutty. Pour into a heatproof
   bowl at once; it burns fast. Set aside 80 g for the dough and 40 g
   for the glaze.
2. Mix. Whisk flour, sugar, yeast and salt in a large bowl. Add the
   warm milk, eggs and vanilla; stir to a shaggy dough. Rest 10
   minutes so the flour hydrates - this makes kneading far easier.
3. Knead. Knead 6-8 minutes (stand mixer, dough hook, medium-low; or
   by hand on a lightly floured counter) until smooth and stretchy.
   Drizzle in the 80 g warm brown butter a spoonful at a time,
   kneading after each addition, then knead 3 more minutes. The dough
   should be soft, slightly tacky, and pull into a thin sheet without
   tearing straight away.
4. First rise. Cover and leave somewhere warm (24-27 C) for 60-75
   minutes, until doubled. A fingertip pressed in should leave a dent
   that springs back only halfway.
5. Shape. Roll on a floured surface to 1.5 cm thick. Cut 12 rounds
   with a 8 cm cutter, then punch 3 cm holes in the centres (a bottle
   cap works). Place each donut and its hole on its own small square
   of baking paper - this is the beginner trick: you lower paper and
   all into the oil, so nothing stretches or deflates.
6. Second rise. Cover loosely and proof 30-40 minutes, until puffy
   and jiggling like set custard when the tray is nudged. Do not skip
   this; under-proofed donuts fry up dense with a raw ring inside.
7. Heat the oil. Pour oil 5 cm deep into a heavy pot and heat to
   175 C (350 F) on a thermometer. Too cool and the donuts drink oil;
   too hot and they brown before the centre cooks. Keep the burner
   adjusting to hold 170-180 C between batches.
8. Fry. Lower 3-4 donuts in on their paper; the paper floats free in
   seconds - lift it out with tongs. Fry 60-75 seconds per side until
   deep golden, flipping once. The pale ring around the middle is the
   sign of a well-proofed donut. Drain on a rack, not paper, so the
   crust stays crisp. Fry the holes 30-40 seconds per side.
9. Glaze. Whisk icing sugar, honey, the 40 g brown butter, milk and
   salt until it falls in a thick ribbon. If it sits in a lump, add
   milk 1 tsp at a time; it should coat the back of a spoon.
10. Dip while warm. After 2 minutes of draining, dip the top of each
    donut in glaze, let the excess drip back for 3 seconds, and set
    glaze-side up. Add a pinch of flaky salt if you like. Wait 10
    minutes for the glaze to set into a thin, crackly shell.

Troubleshooting
- Dense donuts: the milk was hot enough to hurt the yeast, or the
  second rise was cut short. Proof until the jiggle test passes.
- Greasy donuts: the oil fell below 165 C. Fry fewer at a time and let
  the oil recover to 175 C between batches.
- Dark outside, raw inside: the oil ran over 185 C, or the dough was
  rolled thicker than 1.5 cm.
- Glaze sliding off: the donuts were still steaming. Give them the
  full 2 minutes on the rack first.

Eat within 4 hours for the crisp shell; leftovers keep a day in an
airtight box and revive for 8 seconds in the microwave. Make-ahead:
after shaping (step 5), cover and refrigerate up to 12 hours, then
proof at room temperature for 45-60 minutes before frying.
"""


def main() -> None:
    for needed in ("500 g bread flour", "175 C", "60-75 seconds"):
        assert needed in RECIPE
    folder = Path("/output")
    folder.mkdir(parents=True, exist_ok=True)
    (folder / "entry.txt").write_text(RECIPE, encoding="utf-8")
    print(RECIPE)


if __name__ == "__main__":
    main()
