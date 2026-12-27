<#
.SYNOPSIS
  手工工具链构建“C 语言刷题站”离线 APK（aapt2 + javac + d8 + zipalign + apksigner）。
.DESCRIPTION
  不依赖 Gradle：把仓库根目录的静态站点复制进 assets/www，生成启动图标，
  编译资源与 Java，打包 dex，对齐后签名。
.EXAMPLE
  pwsh -File android/build.ps1 -Sdk D:\android\sdk -Jdk 'C:\Program Files\Java\jdk-21'
#>
[CmdletBinding()]
param(
    [string]$Sdk = $env:ANDROID_HOME,
    [string]$Jdk = $env:JAVA_HOME,
    [string]$WorkDir = (Join-Path $env:TEMP 'clanguagequiz-build'),
    [string]$OutDir = (Join-Path $PSScriptRoot 'dist'),
    [string]$OutFile = 'c-language-quiz-v2.apk',
    [string]$Keystore = '',
    [string]$KeystorePassFile = '',
    [string]$KeyAlias = 'clanguagequiz',
    [int]$VersionCode = 2,
    [string]$VersionName = '2.0.0',
    [int]$MinSdk = 24,
    [int]$TargetSdk = 34,
    [string]$BuildToolsVersion = '34.0.0',
    [string]$Platform = 'android-34'
)

$ErrorActionPreference = 'Stop'

$appDir = Join-Path $PSScriptRoot 'app'
$siteRoot = Split-Path -Parent $PSScriptRoot

if (-not $Sdk) { throw '缺少 -Sdk（Android SDK 目录），或设置 ANDROID_HOME。' }
if (-not $Jdk) { throw '缺少 -Jdk（JDK 目录），或设置 JAVA_HOME。' }

$buildTools = Join-Path $Sdk "build-tools\$BuildToolsVersion"
$androidJar = Join-Path $Sdk "platforms\$Platform\android.jar"
foreach ($p in @($buildTools, $androidJar)) {
    if (-not (Test-Path -LiteralPath $p)) { throw "找不到：$p" }
}

$env:JAVA_HOME = $Jdk
$env:PATH = (Join-Path $Jdk 'bin') + ';' + $env:PATH

$aapt2 = Join-Path $buildTools 'aapt2.exe'
$aapt = Join-Path $buildTools 'aapt.exe'
$d8 = Join-Path $buildTools 'd8.bat'
$zipalign = Join-Path $buildTools 'zipalign.exe'
$apksigner = Join-Path $buildTools 'apksigner.bat'
$javac = Join-Path $Jdk 'bin\javac.exe'
$keytool = Join-Path $Jdk 'bin\keytool.exe'

# 清理工作目录：仅允许删除位于仓库之外、层级足够深的临时目录
$workFull = [IO.Path]::GetFullPath($WorkDir)
if ($workFull.TrimEnd('\').Length -lt 12 -or $siteRoot.StartsWith($workFull, [StringComparison]::OrdinalIgnoreCase)) {
    throw "拒绝清理过于宽泛的 WorkDir：$workFull"
}
if (Test-Path -LiteralPath $workFull) { Remove-Item -LiteralPath $workFull -Recurse -Force }
New-Item -ItemType Directory -Path $workFull -Force | Out-Null

Write-Host '[1/7] 复制静态站点到 assets/www'
$www = Join-Path $workFull 'assets\www'
New-Item -ItemType Directory -Path $www -Force | Out-Null
$webFiles = 'index.html', 'styles.css', 'questions.js', 'exams.js', 'app.js', 'manifest.webmanifest', 'sw.js'
foreach ($name in $webFiles) {
    $from = Join-Path $siteRoot $name
    if (-not (Test-Path -LiteralPath $from)) { throw "缺少站点文件：$from" }
    Copy-Item -LiteralPath $from -Destination (Join-Path $www $name)
}
Copy-Item -LiteralPath (Join-Path $siteRoot 'icons') -Destination (Join-Path $www 'icons') -Recurse

Write-Host '[2/7] 准备资源与启动图标'
$res = Join-Path $workFull 'res'
New-Item -ItemType Directory -Path $res -Force | Out-Null
Copy-Item -Path (Join-Path $appDir 'res\*') -Destination $res -Recurse

Add-Type -AssemblyName System.Drawing
function New-ScaledPng([string]$source, [string]$dest, [int]$size) {
    $dir = Split-Path -Parent $dest
    if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
    $img = [System.Drawing.Image]::FromFile($source)
    try {
        $bmp = New-Object System.Drawing.Bitmap $size, $size
        $g = [System.Drawing.Graphics]::FromImage($bmp)
        try {
            $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
            $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
            $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
            $g.DrawImage($img, 0, 0, $size, $size)
        } finally { $g.Dispose() }
        $bmp.Save($dest, [System.Drawing.Imaging.ImageFormat]::Png)
        $bmp.Dispose()
    } finally { $img.Dispose() }
}

$legacyIcon = Join-Path $siteRoot 'icons\icon-512.png'
$maskableIcon = Join-Path $siteRoot 'icons\icon-maskable-512.png'
$densities = [ordered]@{ 'mdpi' = 48; 'hdpi' = 72; 'xhdpi' = 96; 'xxhdpi' = 144; 'xxxhdpi' = 192 }
foreach ($d in $densities.Keys) {
    $size = $densities[$d]
    $dir = Join-Path $res "mipmap-$d"
    New-ScaledPng $legacyIcon (Join-Path $dir 'ic_launcher.png') $size
    New-ScaledPng $maskableIcon (Join-Path $dir 'ic_launcher_foreground.png') ([int]($size * 2.25))
}

Write-Host '[3/7] 编译与链接资源（aapt2）'
$resZip = Join-Path $workFull 'res.zip'
& $aapt2 compile --dir $res -o $resZip
if ($LASTEXITCODE -ne 0) { throw 'aapt2 compile 失败' }

$gen = Join-Path $workFull 'gen'
$baseApk = Join-Path $workFull 'base-unsigned.apk'
& $aapt2 link -o $baseApk -I $androidJar --manifest (Join-Path $appDir 'AndroidManifest.xml') `
    -A (Join-Path $workFull 'assets') --java $gen `
    --min-sdk-version $MinSdk --target-sdk-version $TargetSdk `
    --version-code $VersionCode --version-name $VersionName `
    --auto-add-overlay $resZip
if ($LASTEXITCODE -ne 0) { throw 'aapt2 link 失败' }

Write-Host '[4/7] 编译 Java（javac）'
$javaSrc = Join-Path $workFull 'java'
Copy-Item -LiteralPath (Join-Path $appDir 'java') -Destination $javaSrc -Recurse
$sources = @()
$sources += (Get-ChildItem -LiteralPath $gen -Recurse -Filter '*.java' | ForEach-Object { $_.FullName })
$sources += (Get-ChildItem -LiteralPath $javaSrc -Recurse -Filter '*.java' | ForEach-Object { $_.FullName })
$classes = Join-Path $workFull 'classes'
New-Item -ItemType Directory -Path $classes -Force | Out-Null
& $javac -encoding UTF-8 -source 8 -target 8 -Xlint:-options -nowarn -bootclasspath $androidJar -d $classes @sources
if ($LASTEXITCODE -ne 0) { throw 'javac 失败' }

Write-Host '[5/7] 生成 classes.dex（d8）'
$dexDir = Join-Path $workFull 'dex'
New-Item -ItemType Directory -Path $dexDir -Force | Out-Null
$classFiles = @(Get-ChildItem -LiteralPath $classes -Recurse -Filter '*.class' | ForEach-Object { $_.FullName })
& $d8 "--lib=$androidJar" "--min-api=$MinSdk" "--output=$dexDir" @classFiles
if ($LASTEXITCODE -ne 0) { throw 'd8 失败' }

Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::Open($baseApk, 'Update')
try {
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
        $zip, (Join-Path $dexDir 'classes.dex'), 'classes.dex',
        [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
} finally { $zip.Dispose() }

Write-Host '[6/7] 对齐（zipalign）'
$aligned = Join-Path $workFull 'aligned.apk'
& $zipalign -f -p 4 $baseApk $aligned
if ($LASTEXITCODE -ne 0) { throw 'zipalign 失败' }

Write-Host '[7/7] 签名（apksigner）'
if (-not $Keystore) { $Keystore = Join-Path $workFull 'keys\release.p12' }
if (-not $KeystorePassFile) { $KeystorePassFile = Join-Path (Split-Path -Parent $Keystore) 'keystore.pass.txt' }

if (-not (Test-Path -LiteralPath $Keystore)) {
    $keyDir = Split-Path -Parent $Keystore
    if (-not (Test-Path -LiteralPath $keyDir)) { New-Item -ItemType Directory -Path $keyDir -Force | Out-Null }
    if (Test-Path -LiteralPath $KeystorePassFile) { throw "密钥库不存在但密码文件已存在，拒绝覆盖：$KeystorePassFile" }
    $bytes = New-Object byte[] 24
    [System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
    $password = [Convert]::ToBase64String($bytes).Replace('+', 'A').Replace('/', 'B').TrimEnd('=')
    [System.IO.File]::WriteAllText($KeystorePassFile, $password, (New-Object System.Text.UTF8Encoding($false)))
    & $keytool -genkeypair -v -keystore $Keystore -storetype PKCS12 -alias $KeyAlias `
        -keyalg RSA -keysize 2048 -validity 10000 `
        -dname 'CN=C Language Quiz, O=rainfairy123, C=CN' `
        -storepass $password -keypass $password
    if ($LASTEXITCODE -ne 0) { throw 'keytool 生成密钥失败' }
    Write-Host "  已生成新签名密钥：$Keystore（密码保存在 $KeystorePassFile，请妥善备份，丢失后无法升级已安装的 APK）"
}
if (-not (Test-Path -LiteralPath $KeystorePassFile)) { throw "找不到密钥密码文件：$KeystorePassFile" }

if (-not (Test-Path -LiteralPath $OutDir)) { New-Item -ItemType Directory -Path $OutDir -Force | Out-Null }
$outPath = Join-Path $OutDir $OutFile
if (Test-Path -LiteralPath $outPath) { Remove-Item -LiteralPath $outPath -Force }

# 注意 1：不要给 apksigner 传裸布尔开关（.bat 会把 True 解析成错位参数）。
# 注意 2：不要把同一个密码文件同时传给 --ks-pass 和 --key-pass（apksigner 会
#         复用同一个文件句柄，第二次读取直接 EOF）。PKCS12 的密钥口令与库口令
#         相同，只给 --ks-pass 即可。
# 默认即启用 v2/v3 签名（minSdk 24 时 v1 默认关闭，不影响 Android 7+ 安装）。
& $apksigner sign --ks $Keystore --ks-type PKCS12 --ks-key-alias $KeyAlias `
    "--ks-pass=file:$KeystorePassFile" `
    --out $outPath $aligned
if ($LASTEXITCODE -ne 0) { throw 'apksigner 签名失败' }

& $apksigner verify --verbose --print-certs $outPath
if ($LASTEXITCODE -ne 0) { throw 'apksigner 校验失败' }

& $aapt dump badging $outPath | Select-String -Pattern '^package:|^sdkVersion:|^targetSdkVersion:|^application-label|^uses-permission'

$apk = Get-Item -LiteralPath $outPath
Write-Host ("完成：{0}（{1:N2} MB）" -f $apk.FullName, ($apk.Length / 1MB))
