$prismaPath = "C:\Users\LENOVO\Downloads\ELEVEN BURGER\apps/api\node_modules\prisma"
if (Test-Path $prismaPath) {
    Write-Host "prisma exists"
} else {
    Write-Host "no prisma"
}