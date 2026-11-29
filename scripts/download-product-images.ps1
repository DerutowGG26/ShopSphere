$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

$projectRoot = Split-Path -Parent $PSScriptRoot
$targetDirectory = Join-Path $projectRoot 'public\assets\images\products'
$docsDirectory = Join-Path $projectRoot 'docs'

New-Item -ItemType Directory -Force -Path $targetDirectory | Out-Null
New-Item -ItemType Directory -Force -Path $docsDirectory | Out-Null

$photos = @(
    @{ File = 'product-01.jpg'; PhotoId = 'VdrwI_63-Po'; Product = 'Minimalist Desk Lamp' }
    @{ File = 'product-02.jpg'; PhotoId = 'PDX_a_82obo'; Product = 'Wireless Headphones' }
    @{ File = 'product-03.jpg'; PhotoId = 'ISFopTz7sBo'; Product = 'Ceramic Coffee Mug' }
    @{ File = 'product-04.jpg'; PhotoId = 'a-k2PQJ4_4U'; Product = 'Modern Backpack' }
    @{ File = 'product-05.jpg'; PhotoId = 'wooCKDSO24U'; Product = 'Mechanical Keyboard' }
    @{ File = 'product-06.jpg'; PhotoId = 'ZtxED1cpB1E'; Product = 'Wireless Mouse' }
    @{ File = 'product-07.jpg'; PhotoId = 'TGlwUoFhkik'; Product = 'Bluetooth Speaker' }
    @{ File = 'product-08.jpg'; PhotoId = 'XxvKhAUs2PA'; Product = 'USB-C Hub' }
    @{ File = 'product-09.jpg'; PhotoId = '4nVJUZEJb3s'; Product = 'Portable SSD' }
    @{ File = 'product-10.jpg'; PhotoId = 'RgMvkk2K6V0'; Product = 'Monitor Stand' }
    @{ File = 'product-11.jpg'; PhotoId = 'dUGwH0jO-Ck'; Product = 'Desk Organizer' }
    @{ File = 'product-12.jpg'; PhotoId = 'aHN4dlCa4Oo'; Product = 'Glass Water Bottle' }
    @{ File = 'product-13.jpg'; PhotoId = 'SkEs68liFA0'; Product = 'Stainless Steel Bottle' }
    @{ File = 'product-14.jpg'; PhotoId = 'G9agP2u0Z6A'; Product = 'Travel Wallet' }
    @{ File = 'product-15.jpg'; PhotoId = '5fbbcEr-668'; Product = 'Leather Card Holder' }
    @{ File = 'product-16.jpg'; PhotoId = 'fOyFPPOtLhU'; Product = 'Everyday Tote Bag' }
    @{ File = 'product-17.jpg'; PhotoId = 'qvscqcd2t7c'; Product = 'Minimalist Notebook' }
    @{ File = 'product-18.jpg'; PhotoId = 'UPO46iq2rUs'; Product = 'Premium Desk Mat' }
    @{ File = 'product-19.jpg'; PhotoId = '7FuEauq8cZs'; Product = 'Laptop Sleeve' }
    @{ File = 'product-20.jpg'; PhotoId = 'D12XjlsIoEM'; Product = 'Aluminium Phone Stand' }
    @{ File = 'product-21.jpg'; PhotoId = 'WsEbnsnKbUE'; Product = 'Smart LED Bulb' }
    @{ File = 'product-22.jpg'; PhotoId = 'rMXj3xI-3KY'; Product = 'Ceramic Vase' }
    @{ File = 'product-23.jpg'; PhotoId = 'g3RyNaCGCFU'; Product = 'Scented Candle' }
    @{ File = 'product-24.jpg'; PhotoId = 'VSRjzIj0148'; Product = 'Cotton Throw Blanket' }
    @{ File = 'product-25.jpg'; PhotoId = 'G9H5edUL0T8'; Product = 'Yoga Mat' }
    @{ File = 'product-26.jpg'; PhotoId = 'Mzu7qcmP5tk'; Product = 'Resistance Bands' }
    @{ File = 'product-27.jpg'; PhotoId = '0V1m7in4dvM'; Product = 'Travel Organizer' }
    @{ File = 'product-28.jpg'; PhotoId = 'dPkn4562j3E'; Product = 'Reusable Coffee Cup' }
    @{ File = 'product-29.jpg'; PhotoId = '1Y579--3k5M'; Product = 'Wireless Charger' }
    @{ File = 'product-30.jpg'; PhotoId = 'QRzHL6_nSy4'; Product = 'Compact Umbrella' }
)

$failed = @()

foreach ($photo in $photos) {
    $url = "https://unsplash.com/photos/$($photo.PhotoId)/download?force=true"
    $destination = Join-Path $targetDirectory $photo.File

    try {
        Invoke-WebRequest -Uri $url -OutFile $destination -UseBasicParsing

        $bytes = [System.IO.File]::ReadAllBytes($destination)

        if (
            $bytes.Length -lt 10000 -or
            $bytes[0] -ne 0xFF -or
            $bytes[1] -ne 0xD8
        ) {
            throw 'The downloaded file is not a valid JPEG image.'
        }

        Write-Host "OK: $($photo.Product)" -ForegroundColor Green
    }
    catch {
        if (Test-Path $destination) {
            Remove-Item $destination -Force
        }

        Write-Warning "FAILED: $($photo.Product) - $($_.Exception.Message)"
        $failed += $photo
    }
}

$creditLines = @(
    '# ShopSphere - Product Image Credits'
    ''
    'Product photography sourced from Unsplash.'
    'See individual source pages below.'
    ''
)

foreach ($photo in $photos) {
    $creditLines += "- $($photo.Product): https://unsplash.com/photos/$($photo.PhotoId)"
}

$creditPath = Join-Path $docsDirectory 'IMAGE_CREDITS.md'
$creditLines | Set-Content -Path $creditPath -Encoding UTF8

Write-Host ''
Write-Host "Successful downloads: $($photos.Count - $failed.Count)"

if ($failed.Count -gt 0) {
    Write-Host "Failed downloads: $($failed.Count)" -ForegroundColor Red
    exit 1
}

Write-Host 'All 30 product images downloaded successfully!' -ForegroundColor Green
