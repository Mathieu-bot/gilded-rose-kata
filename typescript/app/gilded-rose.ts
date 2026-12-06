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
      updateItem(item);
    }

    return this.items;
  }
}

function updateItem(item: Item) {
  if (isSulfuras(item)) {
    return;
  }

  updateQualityForTheDay(item);
  decreaseSellIn(item);

  if (isExpired(item)) {
    updateQualityOnceExpired(item);
  }
}

function updateQualityForTheDay(item: Item) {
  switch (item.name) {
    case AGED_BRIE:
      increaseQuality(item);
      break;
    case BACKSTAGE_PASSES:
      increaseBackstagePassesQuality(item);
      break;
    default:
      decreaseQuality(item);
  }
}

function updateQualityOnceExpired(item: Item) {
  switch (item.name) {
    case AGED_BRIE:
      increaseQuality(item);
      break;
    case BACKSTAGE_PASSES:
      item.quality = MIN_QUALITY;
      break;
    default:
      decreaseQuality(item);
  }
}

function increaseBackstagePassesQuality(item: Item) {
  increaseQuality(item);

  if (item.sellIn < BACKSTAGE_DOUBLE_INCREASE_THRESHOLD) {
    increaseQuality(item);
  }

  if (item.sellIn < BACKSTAGE_TRIPLE_INCREASE_THRESHOLD) {
    increaseQuality(item);
  }
}

function decreaseSellIn(item: Item) {
  item.sellIn = item.sellIn - 1;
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
