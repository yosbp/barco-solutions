# Genera public/img/og-image.png (1200x630) a partir del logo oficial.
# Uso: powershell -ExecutionPolicy Bypass -File scripts/generate-og-image.ps1

Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$logoPath = Join-Path $root "public/img/logo-barco-light.png"
$outPath = Join-Path $root "public/img/og-image.png"

$width = 1200
$height = 630

$bitmap = New-Object System.Drawing.Bitmap($width, $height)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

# Fondo con degradado vertical
$top = [System.Drawing.Color]::FromArgb(255, 8, 11, 17)
$bottom = [System.Drawing.Color]::FromArgb(255, 14, 19, 28)
$rect = New-Object System.Drawing.Rectangle(0, 0, $width, $height)
$brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, $top, $bottom, 90)
$graphics.FillRectangle($brush, $rect)

# Acento de marca (azul) en diagonal
$accentBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(60, 14, 165, 233))
$graphics.FillEllipse($accentBrush, 880, -160, 520, 520)

# Logo
$logo = [System.Drawing.Image]::FromFile($logoPath)
$logoWidth = 560
$logoHeight = [int]($logo.Height * ($logoWidth / $logo.Width))
$logoRect = New-Object System.Drawing.Rectangle(90, 150, $logoWidth, $logoHeight)
$graphics.DrawImage($logo, $logoRect)
$logo.Dispose()

# Textos
$titleFont = New-Object System.Drawing.Font("Segoe UI", 44, [System.Drawing.FontStyle]::Bold)
$titleBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 247, 248, 250))
$graphics.DrawString("Desarrollo web en Caracas", $titleFont, $titleBrush, 90, 330)

$subFont = New-Object System.Drawing.Font("Segoe UI", 22, [System.Drawing.FontStyle]::Regular)
$subBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 154, 165, 184))
$graphics.DrawString("Sitios web, e-commerce y automatizaciones a medida", $subFont, $subBrush, 92, 400)

$linkFont = New-Object System.Drawing.Font("Segoe UI", 20, [System.Drawing.FontStyle]::Bold)
$linkBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 56, 189, 248))
$graphics.DrawString("barcosolucionesit.com", $linkFont, $linkBrush, 92, 460)

# Franja inferior
$footerBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 14, 165, 233))
$graphics.FillRectangle($footerBrush, 0, $height - 10, $width, 10)

$bitmap.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)

$graphics.Dispose()
$bitmap.Dispose()

Write-Host "OG image generado en $outPath"
