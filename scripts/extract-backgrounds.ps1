$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$outputDir = Join-Path $root 'src\assets\backgrounds'

if (-not (Test-Path $outputDir)) {
  New-Item -ItemType Directory -Path $outputDir | Out-Null
}

$targetWidth = 1600
$targetHeight = 900

function Save-Crop {
  param(
    [string]$SourcePath,
    [string]$TargetPath,
    [int[]]$Rect
  )

  $source = [System.Drawing.Bitmap]::new($SourcePath)
  $bitmap = [System.Drawing.Bitmap]::new($Rect[2], $Rect[3])
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

  $sourceRect = [System.Drawing.Rectangle]::new($Rect[0], $Rect[1], $Rect[2], $Rect[3])
  $targetRect = [System.Drawing.Rectangle]::new(0, 0, $Rect[2], $Rect[3])
  $graphics.DrawImage($source, $targetRect, $sourceRect, [System.Drawing.GraphicsUnit]::Pixel)

  $graphics.Dispose()
  $source.Dispose()

  $bitmap.Save($TargetPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $bitmap.Dispose()
}

$jobs = @(
  @{ Source = 'designs\inlogscherm.png'; Output = 'login-bg.png'; Rect = @(180, 90, 980, 760) }
  @{ Source = 'designs\scenes\het_koninkrijk.png'; Output = 'kingdom-bg.png'; Rect = @(180, 80, 1310, 760) }
  @{ Source = 'designs\scenes\de_bar.png'; Output = 'bar-bg.png'; Rect = @(170, 80, 1120, 760) }
  @{ Source = 'designs\scenes\de_slaapkamer.png'; Output = 'bedroom-bg.png'; Rect = @(170, 80, 1120, 760) }
  @{ Source = 'designs\scenes\de_cartograaf.png'; Output = 'maproom-bg.png'; Rect = @(170, 80, 1120, 760) }
  @{ Source = 'designs\scenes\de_gastvrouw.png'; Output = 'salon-bg.png'; Rect = @(170, 80, 1240, 760) }
  @{ Source = 'designs\scenes\de_stallen.png'; Output = 'stables-bg.png'; Rect = @(170, 80, 1120, 760) }
  @{ Source = 'designs\scenes\de_tent.png'; Output = 'jester-bg.png'; Rect = @(170, 80, 1120, 760) }
  @{ Source = 'designs\scenes\de_council.png'; Output = 'council-bg.png'; Rect = @(170, 70, 1180, 780) }
  @{ Source = 'designs\Eindoverzicht.png'; Output = 'summary-bg.png'; Rect = @(180, 80, 1160, 780) }
)

foreach ($job in $jobs) {
  $sourcePath = Join-Path $root $job.Source
  $targetPath = Join-Path $outputDir $job.Output
  $rect = $job.Rect

  $source = [System.Drawing.Bitmap]::new($sourcePath)
  $stage = [System.Drawing.Bitmap]::new($targetWidth, $targetHeight)
  $graphics = [System.Drawing.Graphics]::FromImage($stage)
  $graphics.Clear([System.Drawing.Color]::Black)
  $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

  $sourceRect = [System.Drawing.Rectangle]::new($rect[0], $rect[1], $rect[2], $rect[3])
  $targetRect = [System.Drawing.Rectangle]::new(0, 0, $targetWidth, $targetHeight)
  $graphics.DrawImage($source, $targetRect, $sourceRect, [System.Drawing.GraphicsUnit]::Pixel)

  $overlay = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(28, 7, 8, 12))
  $graphics.FillRectangle($overlay, $targetRect)

  $source.Dispose()
  $overlay.Dispose()
  $graphics.Dispose()

  $stage.Save($targetPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $stage.Dispose()
}

Save-Crop -SourcePath (Join-Path $root 'designs\scenes\de_council.png') `
  -TargetPath (Join-Path $outputDir 'council-logo.png') `
  -Rect @(26, 16, 350, 205)
