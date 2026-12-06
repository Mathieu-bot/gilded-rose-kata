import type { Item } from './gilded-rose.ts';
import { BaseItemUpdater } from './base-item-updater.ts';

const DOUBLE_INCREASE_THRESHOLD = 11;
const TRIPLE_INCREASE_THRESHOLD = 6;

export class BackstagePassUpdater extends BaseItemUpdater {
  protected updateQualityForTheDay(item: Item): void {
    BaseItemUpdater.increaseQuality(item);

    if (item.sellIn < DOUBLE_INCREASE_THRESHOLD) {
      BaseItemUpdater.increaseQuality(item);
    }

    if (item.sellIn < TRIPLE_INCREASE_THRESHOLD) {
      BaseItemUpdater.increaseQuality(item);
    }
  }

  protected updateQualityOnceExpired(item: Item): void {
    BaseItemUpdater.resetQuality(item);
  }
}
