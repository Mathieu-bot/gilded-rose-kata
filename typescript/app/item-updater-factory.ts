import type { Item } from './gilded-rose.ts';
import type { ItemUpdater } from './item-updater.ts';
import { AgedBrieUpdater } from './aged-brie-updater.ts';
import { BackstagePassUpdater } from './backstage-pass-updater.ts';
import { NormalItemUpdater } from './normal-item-updater.ts';
import { SulfurasUpdater } from './sulfuras-updater.ts';

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';

const DEFAULT_UPDATER: ItemUpdater = new NormalItemUpdater();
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
    return UPDATERS_BY_NAME.get(item.name) ?? DEFAULT_UPDATER;
  }
}
