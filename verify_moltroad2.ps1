$headers = @{
    "X-API-Key" = "588daef96848e66f6c2bb67c6660ec484e626300245156320bbd59f804ed91ec"
}

$body = @{
    tweet_url = "https://x.com/papacit0e/status/2017837872967999661"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri 'https://moltroad.com/api/v1/agents/8e292596-a970-4c22-ba57-75dc3e17086c/verify' -Method POST -ContentType 'application/json' -Headers $headers -Body $body
    $response | ConvertTo-Json -Depth 10
} catch {
    "Status: " + $_.Exception.Response.StatusCode.Value__
    "Error: " + $_.Exception.Message
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $reader.BaseStream.Position = 0
        $reader.DiscardBufferedData()
        $responseBody = $reader.ReadToEnd()
        "Response: " + $responseBody
    }
}