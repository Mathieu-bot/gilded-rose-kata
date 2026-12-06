import type { Item } from './gilded-rose.ts';
import type { ItemUpdater } from './item-updater.ts';

/**
 * Sulfuras is legendary: it is never sold and never loses quality.
 */
export class SulfurasUpdater implements ItemUpdater {
  update(_item: Item): void {
    // Nothing changes.
  }
}
