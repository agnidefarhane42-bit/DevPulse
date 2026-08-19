$nodeExe = "C:\Users\IBRAHIM AGNIDE\.local\node\node-v22.18.0-win-x64\node.exe"
$prismaPath = "node_modules\prisma\build\index.js"

Write-Host "🔧 Setup DevPulse..." -ForegroundColor Green

# 1. Générer le client Prisma
Write-Host "✅ Génération client Prisma..."
& $nodeExe $prismaPath generate

# 2. Créer le binaire prisma
Write-Host "✅ Création binaire prisma..."
$prismaBin = @"
@echo off
"$nodeExe" "$prismaPath" %*
"@
Set-Content -Path "node_modules\.bin\prisma.cmd" -Value $prismaBin

# 3. Lancer la DB push
Write-Host "✅ Setup DB Neon..."
& $nodeExe $prismaPath db push

Write-Host "✅ Setup terminé !" -ForegroundColor Green
Write-Host "🚀 Pour lancer :" -ForegroundColor Yellow
Write-Host "   cd devpulse" -ForegroundColor Cyan
Write-Host "   npm run dev" -ForegroundColor Cyan
