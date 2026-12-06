import type { Item } from './gilded-rose.ts';
import type { ItemUpdater } from './item-updater.ts';
import { AgedBrieUpdater } from './aged-brie-updater.ts';
import { BackstagePassUpdater } from './backstage-pass-updater.ts';
import { ConjuredItemUpdater } from './conjured-item-updater.ts';
import { NormalItemUpdater } from './normal-item-updater.ts';
import { SulfurasUpdater } from './sulfuras-updater.ts';

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const CONJURED_PREFIX = 'Conjured';

const DEFAULT_UPDATER: ItemUpdater = new NormalItemUpdater();
const CONJURED_UPDATER: ItemUpdater = new ConjuredItemUpdater();
const UPDATERS_BY_NAME = new Map<string, ItemUpdater>([
  [AGED_BRIE, new AgedBrieUpdater()],
  [SULFURAS, new SulfurasUpdater()],
  [BACKSTAGE_PASSES, new BackstagePassUpdater()],
]);

/**
 * Chooses the ItemUpdater matching an item.
 */
export class ItemUpdaterFactory {
  updaterFor(item: Item): ItemUpdater {
    const updater = UPDATERS_BY_NAME.get(item.name);
    if (updater) {
      return updater;
    }

    return item.name.startsWith(CONJURED_PREFIX) ? CONJURED_UPDATER : DEFAULT_UPDATER;
  }
}
