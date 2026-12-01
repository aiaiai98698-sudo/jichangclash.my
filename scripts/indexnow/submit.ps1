param(
  [string]$Key = $env:INDEXNOW_KEY,
  [string]$HostName = $env:INDEXNOW_HOST
)

$ErrorActionPreference = "Stop"

if ([string]::IsNullOrWhiteSpace($Key)) { throw "INDEXNOW_KEY is not set." }
if ([string]::IsNullOrWhiteSpace($HostName)) { throw "INDEXNOW_HOST is not set." }

$sitemapUrl = "https://$HostName/sitemap.xml"
Write-Host "Reading sitemap: $sitemapUrl"
$sitemap = (Invoke-WebRequest -Uri $sitemapUrl -UseBasicParsing).Content
$urls = [regex]::Matches($sitemap, "<loc>([^<]+)</loc>") | ForEach-Object { $_.Groups[1].Value } | Select-Object -Unique

if ($urls.Count -eq 0) { throw "No URLs found in sitemap." }

$body = @{
  host = $HostName
  key = $Key
  keyLocation = "https://$HostName/$Key.txt"
  urlList = @($urls)
} | ConvertTo-Json -Depth 4

Write-Host "Submitting $($urls.Count) URLs to IndexNow..."
try {
  $response = Invoke-WebRequest -Uri "https://api.indexnow.org/indexnow" -Method Post -ContentType "application/json; charset=utf-8" -Body $body -UseBasicParsing
  Write-Host "HTTP $($response.StatusCode) $($response.StatusDescription)"
  Write-Host $response.Content
  Write-Host "Note: API acceptance does not mean the URLs are indexed."
} catch {
  if ($_.Exception.Response) {
    Write-Host "HTTP $([int]$_.Exception.Response.StatusCode) $($_.Exception.Response.StatusDescription)"
    Write-Host "Check key file, host and URL ownership. 429 means rate limited."
  }
  throw
}
