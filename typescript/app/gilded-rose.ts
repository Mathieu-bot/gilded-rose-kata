import { ItemUpdaterFactory } from './item-updater-factory.ts';

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  private readonly updaterFactory = new ItemUpdaterFactory();

  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    if (!Array.isArray(items)) {
      throw new TypeError('items must be an array');
    }
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      this.updaterFactory.updaterFor(item).update(item);
    }

    return this.items;
  }
}
