# Import Dashboard to Grafana
$grafanaUrl = "http://localhost:3001"
$username = "admin"
$password = "admin"

# Create the dashboard JSON
$dashboard = @{
    dashboard = @{
        id = $null
        title = "Self-Healing Infrastructure"
        tags = @("self-healing", "infrastructure")
        style = "dark"
        timezone = "browser"
        panels = @(
            @{
                id = 1
                title = "Service Health"
                type = "stat"
                targets = @(
                    @{
                        expr = "up{job=`"blackbox`"}"
                        legendFormat = "{{instance}}"
                    }
                )
                fieldConfig = @{
                    defaults = @{
                        color = @{
                            mode = "thresholds"
                        }
                        thresholds = @{
                            steps = @(
                                @{color = "red"; value = 0},
                                @{color = "green"; value = 1}
                            )
                        }
                    }
                }
                gridPos = @{h = 8; w = 12; x = 0; y = 0}
            },
            @{
                id = 2
                title = "CPU Usage"
                type = "timeseries"
                targets = @(
                    @{
                        expr = "100 - (avg by(instance) (irate(node_cpu_seconds_total{mode=`"idle`"}[5m])) * 100)"
                        legendFormat = "{{instance}}"
                    }
                )
                gridPos = @{h = 8; w = 12; x = 12; y = 0}
            },
            @{
                id = 3
                title = "Memory Usage"
                type = "timeseries"
                targets = @(
                    @{
                        expr = "(node_memory_MemTotal_bytes - node_memory_MemAvailable_bytes) / node_memory_MemTotal_bytes * 100"
                        legendFormat = "{{instance}}"
                    }
                )
                gridPos = @{h = 8; w = 12; x = 0; y = 8}
            },
            @{
                id = 4
                title = "Service Response Time"
                type = "timeseries"
                targets = @(
                    @{
                        expr = "probe_duration_seconds"
                        legendFormat = "{{instance}}"
                    }
                )
                gridPos = @{h = 8; w = 12; x = 12; y = 8}
            }
        )
        time = @{
            from = "now-1h"
            to = "now"
        }
        refresh = "30s"
    }
    overwrite = $true
}

# Convert to JSON
$dashboardJson = $dashboard | ConvertTo-Json -Depth 10

# Create credentials
$base64AuthInfo = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes(("{0}:{1}" -f $username, $password)))

# Import dashboard
try {
    $response = Invoke-RestMethod -Uri "$grafanaUrl/api/dashboards/db" -Method POST -Body $dashboardJson -ContentType "application/json" -Headers @{Authorization=("Basic {0}" -f $base64AuthInfo)}
    Write-Host "✅ Dashboard imported successfully!" -ForegroundColor Green
    Write-Host "Dashboard URL: $grafanaUrl$($response.url)" -ForegroundColor Cyan
} catch {
    Write-Host "❌ Failed to import dashboard: $($_.Exception.Message)" -ForegroundColor Red
}
