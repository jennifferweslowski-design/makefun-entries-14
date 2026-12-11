import os

TEXT = """Baccarat Rouge 540, the kitchen-table version

You need (from any perfumery-supply shop): ambroxan crystals, Iso E Super,
Hedione, saffron absolute or a saffron tincture, jasmine absolute, cedarwood
oil, fir balsam absolute, oakmoss absolute, ethyl maltol (the cotton-candy
sugar note), and perfumer's alcohol. A 10 ml amber bottle and a pipette.

The blend, in drops, for a 10 ml bottle:
- 14 drops Iso E Super (the amberwood glow everything floats on)
- 8 drops ambroxan, pre-dissolved 10% in alcohol (the ambergris warmth)
- 5 drops Hedione (jasmine's airy shine without the flowers shouting)
- 3 drops jasmine absolute
- 2 drops saffron tincture (the metallic red sparkle on top)
- 4 drops cedarwood oil
- 2 drops fir balsam absolute
- 1 drop oakmoss absolute, diluted 10% (a whisper, no more)
- 3 drops ethyl maltol, 10% in alcohol (the burnt-sugar sweetness)

Order matters: dissolve the ambroxan and ethyl maltol first, add the base
notes (oakmoss, fir, cedar), then the heart (Iso E Super, Hedione, jasmine),
and the saffron last so it stays bright. Top up with perfumer's alcohol to
10 ml, about an 18% strength, which wears like the original: loud for an
hour, then a warm skin scent all day.

Macerate two weeks in a dark drawer, shaking every few days; the saffron
settles into the amber around day ten. Spray once on skin, not clothes,
and store away from sunlight. Patch-test first: oakmoss and jasmine can
irritate, and this is an inspired-by home blend, not the commercial formula.
If it reads too sweet, halve the ethyl maltol next batch; too sharp, add
two drops of Iso E Super and wait another week before judging it.
"""

os.makedirs("/output", exist_ok=True)
with open("/output/entry.txt", "w") as f:
    f.write(TEXT)
print(TEXT)
