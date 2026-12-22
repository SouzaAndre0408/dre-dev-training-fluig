# Servidor local do DRE.dev Training Fluig.
# Atende SOMENTE este computador (localhost) e grava o progresso em arquivo.
param(
    [int]$Porta = 8777,
    [string]$Espelho = (Join-Path $env:LOCALAPPDATA 'DREdevTraining'),
    [switch]$SemNavegador,
    [int]$MinutosOcioso = 720
)
$ErrorActionPreference = 'Stop'
$raiz = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$arquivoPasta = Join-Path $raiz 'meu-progresso\progresso.js'
$arquivoEspelho = Join-Path $Espelho 'progresso.js'
$utf8 = New-Object Text.UTF8Encoding($false)
$tipos = @{ '.html' = 'text/html; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'; '.css' = 'text/css; charset=utf-8'
            '.png' = 'image/png'; '.jpg' = 'image/jpeg'; '.svg' = 'image/svg+xml'; '.json' = 'application/json; charset=utf-8'
            '.md' = 'text/plain; charset=utf-8'; '.txt' = 'text/plain; charset=utf-8' }

# usa o mesmo navegador que abre o index.html, para enxergar o que foi feito nele
function Get-Navegador {
    $edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe")
    $chrome = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
                "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe")
    $padrao = ''
    foreach ($chave in 'Explorer\FileExts\.html', 'Shell\Associations\UrlAssociations\http') {
        try { $padrao = (Get-ItemProperty "HKCU:\Software\Microsoft\Windows\$(if ($chave -like 'Explorer*') { 'CurrentVersion\' })$chave\UserChoice").ProgId } catch { }
        if ($padrao) { break }
    }
    $ordem = if ($padrao -like '*Chrome*') { $chrome + $edge } else { $edge + $chrome }
    return $ordem | Where-Object { Test-Path $_ } | Select-Object -First 1
}

function Open-Site([string]$url) {
    if ($SemNavegador) { return }
    $exe = Get-Navegador
    if (-not $exe) { Start-Process $url; return }
    # sem progresso em arquivo ainda: passa primeiro pelo index.html direto, que entrega o que ja foi feito nele
    $atual = Get-Progresso
    if (-not $atual -or -not $atual.data) {
        $porta = ([Uri]$url).Port
        $url = ([Uri](Join-Path $raiz 'index.html')).AbsoluteUri + "#ir=$porta"
    }
    Start-Process $exe "--app=`"$url`""
}

function Get-Data([string]$caminho) {
    if (-not (Test-Path $caminho)) { return $null }
    $texto = [IO.File]::ReadAllText($caminho, $utf8)
    $m = [regex]::Match($texto, '(?m)^  "updatedAt": "([^"]*)"')
    if (-not $m.Success) { return $null }
    return @{ data = $m.Groups[1].Value; texto = $texto }
}

# o mais novo entre a pasta do projeto e a copia do computador
function Get-Progresso {
    $a = Get-Data $arquivoPasta
    $b = Get-Data $arquivoEspelho
    if ($a -and $b) { if ([string]::CompareOrdinal($b.data, $a.data) -gt 0) { return $b } else { return $a } }
    if ($a) { return $a }
    return $b
}

function Write-Arquivo([string]$caminho, [string]$texto) {
    $pasta = Split-Path $caminho
    if (-not (Test-Path $pasta)) { New-Item -ItemType Directory -Force $pasta | Out-Null }
    $temp = "$caminho.tmp"
    [IO.File]::WriteAllText($temp, $texto, $utf8)
    Move-Item -Force $temp $caminho
}

function Save-Progresso([string]$json) {
    $dados = $json | ConvertFrom-Json
    if ($dados.app -ne 'fluig-academy') { return 400 }
    $texto = "// Seu progresso no DRE.dev Training Fluig. Gravado automaticamente.`nwindow.FA_ARQUIVO = $json;`n"
    $m = [regex]::Match($texto, '(?m)^  "updatedAt": "([^"]*)"')
    if (-not $m.Success) { return 400 }
    $atual = Get-Progresso
    # uma aba antiga nunca apaga um progresso mais novo
    if ($atual -and [string]::CompareOrdinal($m.Groups[1].Value, $atual.data) -lt 0) { return 409 }
    # copia de seguranca do dia (guarda as 10 ultimas)
    if (Test-Path $arquivoPasta) {
        $copias = Join-Path $raiz 'meu-progresso\copias'
        $hoje = Join-Path $copias ('progresso-' + (Get-Date -Format 'yyyy-MM-dd') + '.js')
        if (-not (Test-Path $hoje)) {
            New-Item -ItemType Directory -Force $copias | Out-Null
            Copy-Item $arquivoPasta $hoje
            Get-ChildItem $copias -Filter 'progresso-*.js' | Sort-Object Name -Descending | Select-Object -Skip 10 | Remove-Item -Force
        }
    }
    Write-Arquivo $arquivoPasta $texto
    try { Write-Arquivo $arquivoEspelho $texto } catch { }
    return 204
}

$ouvinte = $null
foreach ($p in $Porta..($Porta + 4)) {
    $url = "http://localhost:$p/"
    try {
        $r = Invoke-WebRequest "${url}__dredev/ping" -UseBasicParsing -TimeoutSec 2
        if ($r.Content -eq "dredev2|$raiz") { Open-Site $url; exit 0 }
        continue
    } catch { }
    try {
        $o = New-Object Net.HttpListener
        $o.Prefixes.Add($url)
        $o.Start()
        $ouvinte = $o
        break
    } catch { }
}
if (-not $ouvinte) {
    # sem porta livre: abre o arquivo direto, o progresso fica no navegador
    if (-not $SemNavegador) { Start-Process (Join-Path $raiz 'index.html') }
    exit 1
}
Open-Site $url

$registro = Join-Path $PSScriptRoot 'servidor.log'
function Write-Registro([string]$texto) {
    try { Add-Content -Path $registro -Value ("{0:yyyy-MM-dd HH:mm:ss}  {1}" -f (Get-Date), $texto) } catch { }
}
Write-Registro "ligado em $url"
$falhas = 0
while ($ouvinte.IsListening -and $falhas -lt 50) {
    try {
        $espera = $ouvinte.GetContextAsync()
        if (-not $espera.Wait([TimeSpan]::FromMinutes($MinutosOcioso))) { Write-Registro 'desligado por falta de uso'; break }
        $ctx = $espera.Result
        $falhas = 0
    } catch {
        $falhas++
        Write-Registro "erro ao esperar: $($_.Exception.Message)"
        Start-Sleep -Milliseconds 300
        continue
    }
    $req = $ctx.Request
    $res = $ctx.Response
    try {
        $res.Headers.Add('Cache-Control', 'no-store')
        $caminho = [Uri]::UnescapeDataString($req.Url.AbsolutePath).TrimStart('/')
        $corpo = $null
        if ($req.Url.Host -ne 'localhost') {
            $res.StatusCode = 403
        } elseif ($caminho -eq '__dredev/ping') {
            $res.ContentType = 'text/plain; charset=utf-8'
            $corpo = $utf8.GetBytes("dredev2|$raiz")
        } elseif ($caminho -eq '__dredev/ola.js') {
            $res.ContentType = $tipos['.js']
            $corpo = $utf8.GetBytes('window.DREDEV_OLA = true;')
        } elseif ($caminho -eq '__dredev/save') {
            # o cabecalho proprio impede que outro site grave aqui
            if ($req.HttpMethod -ne 'POST' -or $req.Headers['X-DreDev'] -ne '1' -or $req.ContentLength64 -gt 5MB) {
                $res.StatusCode = 403
            } else {
                $leitor = New-Object IO.StreamReader($req.InputStream, $utf8)
                $res.StatusCode = Save-Progresso $leitor.ReadToEnd()
            }
        } elseif ($caminho -eq 'meu-progresso/progresso.js') {
            $atual = Get-Progresso
            $res.ContentType = $tipos['.js']
            if ($atual) { $corpo = $utf8.GetBytes($atual.texto) } else { $corpo = $utf8.GetBytes('') }
        } else {
            if (-not $caminho) { $caminho = 'index.html' }
            $alvo = [IO.Path]::GetFullPath((Join-Path $raiz $caminho))
            if ($alvo.StartsWith($raiz.TrimEnd('\') + '\', [StringComparison]::OrdinalIgnoreCase) -and (Test-Path $alvo -PathType Leaf)) {
                $tipo = $tipos[[IO.Path]::GetExtension($alvo).ToLower()]
                if ($tipo) { $res.ContentType = $tipo }
                $corpo = [IO.File]::ReadAllBytes($alvo)
            } else {
                $res.StatusCode = 404
            }
        }
        if ($corpo -ne $null) { $res.ContentLength64 = $corpo.Length; $res.OutputStream.Write($corpo, 0, $corpo.Length) }
    } catch {
        try { $res.StatusCode = 500 } catch { }
    } finally {
        try { $res.Close() } catch { }
    }
}
Write-Registro 'encerrado'
$ouvinte.Stop()
