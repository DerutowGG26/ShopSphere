<?php

declare(strict_types=1);

namespace App\Utils;

use InvalidArgumentException;

final class MoneyFormatter
{
    public static function formatFromGrosz(int $grosz): string
    {
        if ($grosz < 0) {
            throw new InvalidArgumentException('Amount cannot be negative');
        }

        return number_format($grosz / 100, 2, '.', ' ') . ' PLN';
    }
}
