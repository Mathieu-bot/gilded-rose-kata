import type { Item } from './gilded-rose.ts';
import { BaseItemUpdater } from './base-item-updater.ts';

/**
 * An item that loses quality every day, and loses it twice as fast once expired
 * (the daily loss is applied a second time after the sell-by date).
 * The rate is the quality lost per day (1 for a normal item, 2 for a conjured one).
 */
export class DegradingItemUpdater extends BaseItemUpdater {
  private readonly dailyRate: number;

  constructor(dailyRate: number) {
    super();
    this.dailyRate = dailyRate;
  }

  protected updateQualityForTheDay(item: Item): void {
    BaseItemUpdater.decreaseQuality(item, this.dailyRate);
  }

  protected updateQualityOnceExpired(item: Item): void {
    BaseItemUpdater.decreaseQuality(item, this.dailyRate);
  }
}
