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

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;
const BACKSTAGE_DOUBLE_INCREASE_THRESHOLD = 11;
const BACKSTAGE_TRIPLE_INCREASE_THRESHOLD = 6;

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      if (!isAgedBrie(item) && !isBackstagePasses(item)) {
        if (!isSulfuras(item)) {
          decreaseQuality(item);
        }
      } else {
        increaseQuality(item);

        if (isBackstagePasses(item)) {
          if (item.sellIn < BACKSTAGE_DOUBLE_INCREASE_THRESHOLD) {
            increaseQuality(item);
          }

          if (item.sellIn < BACKSTAGE_TRIPLE_INCREASE_THRESHOLD) {
            increaseQuality(item);
          }
        }
      }

      if (!isSulfuras(item)) {
        item.sellIn = item.sellIn - 1;
      }

      if (isExpired(item)) {
        if (!isAgedBrie(item)) {
          if (!isBackstagePasses(item)) {
            if (!isSulfuras(item)) {
              decreaseQuality(item);
            }
          } else {
            item.quality = MIN_QUALITY;
          }
        } else {
          increaseQuality(item);
        }
      }
    }

    return this.items;
  }
}

function isAgedBrie(item: Item): boolean {
  return item.name === AGED_BRIE;
}

function isSulfuras(item: Item): boolean {
  return item.name === SULFURAS;
}

function isBackstagePasses(item: Item): boolean {
  return item.name === BACKSTAGE_PASSES;
}

function isExpired(item: Item): boolean {
  return item.sellIn < 0;
}

function increaseQuality(item: Item) {
  if (item.quality < MAX_QUALITY) {
    item.quality = item.quality + 1;
  }
}

function decreaseQuality(item: Item) {
  if (item.quality > MIN_QUALITY) {
    item.quality = item.quality - 1;
  }
}
