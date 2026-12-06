<?php

declare(strict_types=1);

namespace GildedRose;

/**
 * Chooses the ItemUpdater matching an item.
 */
final class ItemUpdaterFactory
{
    private const AGED_BRIE = 'Aged Brie';

    private const SULFURAS = 'Sulfuras, Hand of Ragnaros';

    private const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';

    private const CONJURED_PREFIX = 'Conjured';

    /**
     * @var array<string, ItemUpdater>
     */
    private readonly array $updatersByName;

    private readonly ItemUpdater $defaultUpdater;

    private readonly ItemUpdater $conjuredUpdater;

    public function __construct()
    {
        $this->updatersByName = [
            self::AGED_BRIE => new AgedBrieUpdater(),
            self::SULFURAS => new SulfurasUpdater(),
            self::BACKSTAGE_PASSES => new BackstagePassUpdater(),
        ];
        $this->defaultUpdater = new DegradingItemUpdater(1);
        $this->conjuredUpdater = new DegradingItemUpdater(2);
    }

    public function updaterFor(Item $item): ItemUpdater
    {
        if (isset($this->updatersByName[$item->name])) {
            return $this->updatersByName[$item->name];
        }

        return str_starts_with($item->name, self::CONJURED_PREFIX) ? $this->conjuredUpdater : $this->defaultUpdater;
    }
}
