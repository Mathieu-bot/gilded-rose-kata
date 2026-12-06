import type { Item } from './gilded-rose.ts';
import { BaseItemUpdater } from './base-item-updater.ts';

/**
 * Conjured items degrade twice as fast as normal items.
 */
export class ConjuredItemUpdater extends BaseItemUpdater {
  protected updateQualityForTheDay(item: Item): void {
    BaseItemUpdater.decreaseQuality(item);
    BaseItemUpdater.decreaseQuality(item);
  }

  protected updateQualityOnceExpired(item: Item): void {
    BaseItemUpdater.decreaseQuality(item);
    BaseItemUpdater.decreaseQuality(item);
  }
}
