$root = Get-Location
$files = Get-ChildItem -Recurse -Filter *.html
foreach ($file in $files) {
    $text = Get-Content -Path $file.FullName -Raw
    $relativeDir = $file.DirectoryName.Substring($root.Path.Length).TrimStart('\', '/')
    $depth = 0
    if ($relativeDir) {
        $depth = ($relativeDir -split '[\\/]').Count
    }

    if ($depth -eq 0) { $correct = 'chatbot/chatbot-loader.js' }
    else { $correct = ('../' * $depth) + 'chatbot/chatbot-loader.js' }

    if ($text -match 'src="[^"]*chatbot-loader\.js"') {
        $newText = [System.Text.RegularExpressions.Regex]::Replace($text, 'src="[^"]*chatbot-loader\.js"', 'src="' + $correct + '"')
        if ($newText -ne $text) {
            Set-Content -Path $file.FullName -Value $newText -Encoding UTF8
            Write-Host "UPDATED $($file.FullName) -> $correct"
        }
    } elseif ($text -match '</body>') {
        $scriptTag = '  <script src="' + $correct + '"></script>' + "`r`n"
        $newText = $text.Replace('</body>', $scriptTag + '</body>')
        Set-Content -Path $file.FullName -Value $newText -Encoding UTF8
        Write-Host "APPENDED $($file.FullName) -> $correct"
    }
}
