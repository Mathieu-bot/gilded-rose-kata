# Gilded Rose Refactoring Kata — PHP and TypeScript

The [Gilded Rose kata](https://github.com/emilybache/GildedRose-Refactoring-Kata), refactored in PHP and TypeScript
with the same six steps as the Java correction ([hei-ryan/gilded-rose-kata-java](https://github.com/hei-ryan/gilded-rose-kata-java)):

1. Safety net: characterization tests and a golden master generated from the original code.
2. Mechanical cleanup: named constants and helpers.
3. Decomposition: short methods and a guard clause.
4. Polymorphism: one updater per item kind.
5. Conjured: the new rule, tests first.
6. Finishing: no duplication, invalid input rejected, documented design.

Each step is one or more commits, with all tests passing before and after.

- [`php/`](php/README.md): PHP 8, PHPUnit.
- [`typescript/`](typescript/README.md): TypeScript, Vitest.

Both golden masters are byte-identical to the Java one, so the three versions share the same original behavior.
