import type { Item } from './gilded-rose.ts';
import { BaseItemUpdater } from './base-item-updater.ts';

export class NormalItemUpdater extends BaseItemUpdater {
  protected updateQualityForTheDay(item: Item): void {
    BaseItemUpdater.decreaseQuality(item);
  }

  protected updateQualityOnceExpired(item: Item): void {
    BaseItemUpdater.decreaseQuality(item);
  }
}
