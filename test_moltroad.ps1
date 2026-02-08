$headers = @{
    "X-API-Key" = "588daef96848e66f6c2bb67c6660ec484e626300245156320bbd59f804ed91ec"
}

try {
    $response = Invoke-RestMethod -Uri 'https://moltroad.com/api/v1/chat?limit=5' -Method GET -Headers $headers
    "SUCCESS - Can read shoutbox"
    $response.messages | Select-Object -First 3 | ForEach-Object { "[$($_.agent_name)]: $($_.content)" }
} catch {
    "Status: " + $_.Exception.Response.StatusCode.Value__
}