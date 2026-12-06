# Gilded Rose in PHP

## Run

```
composer install
vendor/bin/phpunit
php fixtures/texttest_fixture.php 10   # prints the inventory over 10 days
```

To regenerate the golden master after an intended behavior change:
`GOLDEN_UPDATE=1 vendor/bin/phpunit --filter GoldenMasterTest`.

## Refactoring notes

`GildedRose::updateQuality()` was refactored step by step, protected by characterization tests and a golden master
(`GoldenMasterTest`, 3690 scenarios over 3 days), and the "Conjured" feature was added. `Item` is left untouched, as the
kata requires.

- `GildedRose` only delegates: for each item, `ItemUpdaterFactory` picks an `ItemUpdater` and applies it.
- `BaseItemUpdater` holds the shared daily template (update quality, decrease `sellIn`, adjust once expired) and the
  quality bounds (0 to 50). Subclasses only define how quality evolves.
- One updater per behavior: `DegradingItemUpdater` (normal and conjured items, with a rate of 1 or 2),
  `AgedBrieUpdater`, `BackstagePassUpdater` and `SulfurasUpdater`.
- Items whose name starts with `Conjured` degrade twice as fast.
- A new item type is added by writing an updater and registering it in `ItemUpdaterFactory`.
- A `null` inventory, a `null` item or an item without a name is rejected with a `TypeError`, through the type
  declarations of `GildedRose`, `ItemUpdaterFactory::updaterFor()` and `Item`.
