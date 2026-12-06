import type { Item } from './gilded-rose.ts';
import { BaseItemUpdater } from './base-item-updater.ts';

export class AgedBrieUpdater extends BaseItemUpdater {
  protected updateQualityForTheDay(item: Item): void {
    BaseItemUpdater.increaseQuality(item);
  }

  protected updateQualityOnceExpired(item: Item): void {
    BaseItemUpdater.increaseQuality(item);
  }
}
