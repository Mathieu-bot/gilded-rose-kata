# Gilded Rose in TypeScript

## Run

```
npm install
npm test              # Vitest
npm run typecheck     # tsc --noEmit
npm run texttest -- 10   # prints the inventory over 10 days (Node runs the .ts file directly)
```

To regenerate the golden master after an intended behavior change:
`GOLDEN_UPDATE=1 npx vitest run golden-master`.

## Refactoring notes

`GildedRose.updateQuality()` was refactored step by step, protected by characterization tests and a golden master
(`test/vitest/golden-master.spec.ts`, 3690 scenarios over 3 days), and the "Conjured" feature was added. `Item` is
left untouched, as the kata requires.

- `GildedRose` only delegates: for each item, `ItemUpdaterFactory` picks an `ItemUpdater` and applies it.
- `BaseItemUpdater` holds the shared daily template (update quality, decrease `sellIn`, adjust once expired) and the
  quality bounds (0 to 50). Subclasses only define how quality evolves.
- One updater per behavior: `DegradingItemUpdater` (normal and conjured items, with a rate of 1 or 2),
  `AgedBrieUpdater`, `BackstagePassUpdater` and `SulfurasUpdater`.
- Items whose name starts with `Conjured` degrade twice as fast.
- A new item type is added by writing an updater and registering it in `ItemUpdaterFactory`.
- Types are erased at runtime, so a `null` inventory, a `null` item or an item without a name is rejected explicitly
  with a `TypeError`.
