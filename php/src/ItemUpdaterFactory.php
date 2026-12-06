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

    /**
     * @var array<string, ItemUpdater>
     */
    private readonly array $updatersByName;

    private readonly ItemUpdater $defaultUpdater;

    public function __construct()
    {
        $this->updatersByName = [
            self::AGED_BRIE => new AgedBrieUpdater(),
            self::SULFURAS => new SulfurasUpdater(),
            self::BACKSTAGE_PASSES => new BackstagePassUpdater(),
        ];
        $this->defaultUpdater = new NormalItemUpdater();
    }

    public function updaterFor(Item $item): ItemUpdater
    {
        return $this->updatersByName[$item->name] ?? $this->defaultUpdater;
    }
}
