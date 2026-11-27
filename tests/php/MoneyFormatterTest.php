<?php

declare(strict_types=1);

namespace Tests;

use App\Utils\MoneyFormatter;
use InvalidArgumentException;
use PHPUnit\Framework\TestCase;

final class MoneyFormatterTest extends TestCase
{
    public function testFormatsMoneyCorrectly(): void
    {
        self::assertSame('99.99 PLN', MoneyFormatter::formatFromGrosz(9999));
    }

    public function testFormatsZero(): void
    {
        self::assertSame('0.00 PLN', MoneyFormatter::formatFromGrosz(0));
    }

    public function testRejectsNegativeAmounts(): void
    {
        $this->expectException(InvalidArgumentException::class);

        MoneyFormatter::formatFromGrosz(-100);
    }
}
