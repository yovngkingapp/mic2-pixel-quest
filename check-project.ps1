# check-project.ps1 — Verificacion de carpeta para deploy a GitHub Pages
# Uso desde C:\Users\jorge\Proyectos\Mic-Game:
#   powershell -ExecutionPolicy Bypass -File check-project.ps1

$ErrorActionPreference = "Continue"

Write-Host ""
Write-Host "=== MIC-II - Verificacion de proyecto ===" -ForegroundColor Cyan
Write-Host "Carpeta: $(Get-Location)" -ForegroundColor DarkGray
Write-Host ""

$errors   = @()
$warnings = @()
$ok       = 0

function Report-Ok   { param($m) Write-Host "  [OK]   $m" -ForegroundColor Green;  $script:ok++ }
function Report-Fail { param($m) Write-Host "  [FAIL] $m" -ForegroundColor Red;    $script:errors += $m }
function Report-Warn { param($m) Write-Host "  [WARN] $m" -ForegroundColor Yellow; $script:warnings += $m }

# --- 1. Archivos raiz ---
Write-Host "--- 1. Archivos raiz ---" -ForegroundColor Cyan
foreach ($f in @("index.html", "styles.css", "app.js", "casos.js", "personajes.js")) {
    if (Test-Path -LiteralPath $f -PathType Leaf) {
        $kb = [math]::Round((Get-Item -LiteralPath $f).Length / 1KB, 1)
        Report-Ok "$f  ($kb KB)"
    } else {
        Report-Fail "Falta archivo raiz: $f"
    }
}
Write-Host ""

# --- 2. Carpetas ---
Write-Host "--- 2. Carpetas ---" -ForegroundColor Cyan
foreach ($d in @("data", "assets\sprites")) {
    if (Test-Path -LiteralPath $d -PathType Container) {
        $n = (Get-ChildItem -LiteralPath $d -File -ErrorAction SilentlyContinue).Count
        Report-Ok "$d/  ($n archivos)"
    } else {
        Report-Fail "Falta carpeta: $d/"
    }
}
Write-Host ""

# --- 3. Archivos de datos (case-sensitive) ---
Write-Host "--- 3. Archivos de datos ---" -ForegroundColor Cyan
$dataExpected = @("casos_clinica.js", "casos_comunitaria.js", "casos_educacional.js", "casos_laboral.js")
if (Test-Path -LiteralPath "data" -PathType Container) {
    $actualData = Get-ChildItem -LiteralPath "data" -File | Select-Object -ExpandProperty Name
    foreach ($expected in $dataExpected) {
        $match = $actualData | Where-Object { $_ -ceq $expected }
        if ($match) {
            $kb = [math]::Round((Get-Item -LiteralPath "data\$expected").Length / 1KB, 1)
            Report-Ok "data\$expected  ($kb KB)"
        } else {
            $maybe = $actualData | Where-Object { $_.ToLower() -eq $expected.ToLower() }
            if ($maybe) {
                Report-Fail "data\$expected - existe como '$maybe' (MAYUSCULAS DISTINTAS, GitHub Pages fallara)"
            } else {
                Report-Fail "Falta data\$expected"
            }
        }
    }
    foreach ($f in $actualData) {
        if ($dataExpected -notcontains $f) {
            Report-Warn "Extra en data/: $f (no bloquea, pero puedes borrarlo)"
        }
    }
}
Write-Host ""

# --- 4. Sprites (case-sensitive) ---
Write-Host "--- 4. Sprites ---" -ForegroundColor Cyan
$spriteExpected = @()
foreach ($a in @("Clinico", "Comunitaria", "Educacional", "Laboral")) {
    $spriteExpected += "$a.jpeg"
    $spriteExpected += "${a}_V1.jpeg"
    $spriteExpected += "${a}_V2.jpeg"
    $spriteExpected += "${a}_V3.jpeg"
    $spriteExpected += "${a}_V4.jpeg"
}
if (Test-Path -LiteralPath "assets\sprites" -PathType Container) {
    $actualSprites = Get-ChildItem -LiteralPath "assets\sprites" -File | Select-Object -ExpandProperty Name
    foreach ($expected in $spriteExpected) {
        $match = $actualSprites | Where-Object { $_ -ceq $expected }
        if ($match) {
            $kb = [math]::Round((Get-Item -LiteralPath "assets\sprites\$expected").Length / 1KB, 1)
            Report-Ok "assets\sprites\$expected  ($kb KB)"
        } else {
            $maybe = $actualSprites | Where-Object { $_.ToLower() -eq $expected.ToLower() }
            if ($maybe) {
                Report-Fail "assets\sprites\$expected - existe como '$maybe' (MAYUSCULAS DISTINTAS)"
            } else {
                Report-Fail "Falta assets\sprites\$expected"
            }
        }
    }
}
Write-Host ""

# --- 5. Fondos (.jpeg / .jpg / .png) ---
Write-Host "--- 5. Fondos de area ---" -ForegroundColor Cyan
if (Test-Path -LiteralPath "assets\sprites" -PathType Container) {
    $actualSprites = Get-ChildItem -LiteralPath "assets\sprites" -File | Select-Object -ExpandProperty Name
    foreach ($bn in @("Fondo_Clinico", "Fondo_Comunitaria", "Fondo_Educacional", "Fondo_Laboral")) {
        $found = $null
        foreach ($ext in @(".jpeg", ".jpg", ".png")) {
            $cand = "$bn$ext"
            if ($actualSprites | Where-Object { $_ -ceq $cand }) { $found = $cand; break }
        }
        if ($found) {
            $kb = [math]::Round((Get-Item -LiteralPath "assets\sprites\$found").Length / 1KB, 1)
            Report-Ok "assets\sprites\$found  ($kb KB)"
        } else {
            Report-Warn "Falta $bn.(jpeg|jpg|png) - usa gradiente fallback"
        }
    }
}
Write-Host ""

# --- 6. Archivos grandes ---
Write-Host "--- 6. Archivos grandes (>5 MB) ---" -ForegroundColor Cyan
$big = Get-ChildItem -Recurse -File -ErrorAction SilentlyContinue |
    Where-Object { $_.Length -gt 5MB -and $_.FullName -notmatch "\\node_modules\\" -and $_.FullName -notmatch "\\\.git\\" }
if ($big) {
    foreach ($bf in $big) {
        $mb = [math]::Round($bf.Length / 1MB, 2)
        Report-Warn "Grande: $($bf.FullName) - $mb MB"
    }
} else {
    Report-Ok "Sin archivos >5 MB"
}
Write-Host ""

# --- 7. Archivos basura ---
Write-Host "--- 7. Archivos basura ---" -ForegroundColor Cyan
$junkFound = $false
foreach ($j in @("node_modules", ".vscode", ".idea", "Thumbs.db", ".DS_Store", "desktop.ini")) {
    if (Test-Path -LiteralPath $j) {
        Report-Warn "Encontrado: $j - agregalo a .gitignore"
        $junkFound = $true
    }
}
if (-not $junkFound) { Report-Ok "Sin archivos basura detectados" }
Write-Host ""

# --- 8. .gitignore ---
Write-Host "--- 8. .gitignore ---" -ForegroundColor Cyan
if (Test-Path -LiteralPath ".gitignore" -PathType Leaf) {
    Report-Ok ".gitignore existe"
} else {
    Report-Warn "No hay .gitignore - recomiendo crearlo antes de subir"
}
Write-Host ""

# --- 9. Repo Git ---
Write-Host "--- 9. Repositorio Git ---" -ForegroundColor Cyan
if (Test-Path -LiteralPath ".git" -PathType Container) {
    $branch = ""
    try { $branch = (git rev-parse --abbrev-ref HEAD 2>$null) } catch {}
    if ($branch) { Report-Ok "Repo Git inicializado (rama: $branch)" }
    else         { Report-Ok "Repo Git inicializado" }
} else {
    Write-Host "  [INFO] Repo Git NO inicializado - ejecuta 'git init -b main' antes de subir" -ForegroundColor Cyan
}
Write-Host ""

# --- RESUMEN ---
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "  RESUMEN" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "  OK          : $ok" -ForegroundColor Green
Write-Host "  Errores     : $($errors.Count)" -ForegroundColor $(if ($errors.Count -gt 0) { "Red" } else { "Green" })
Write-Host "  Advertencias: $($warnings.Count)" -ForegroundColor $(if ($warnings.Count -gt 0) { "Yellow" } else { "Green" })
Write-Host ""

if ($errors.Count -gt 0) {
    Write-Host "ERRORES (resolver antes de subir):" -ForegroundColor Red
    foreach ($e in $errors) { Write-Host "  X $e" -ForegroundColor Red }
    Write-Host ""
}

if ($warnings.Count -gt 0) {
    Write-Host "ADVERTENCIAS (no bloquean):" -ForegroundColor Yellow
    foreach ($w in $warnings) { Write-Host "  ! $w" -ForegroundColor Yellow }
    Write-Host ""
}

if ($errors.Count -eq 0) {
    Write-Host "  [OK] LISTO PARA SUBIR A GITHUB" -ForegroundColor Green
    exit 0
} else {
    Write-Host "  [FAIL] FALTAN COSAS - revisa los errores arriba" -ForegroundColor Red
    exit 1
}