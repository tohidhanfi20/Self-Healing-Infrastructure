import json
import os
import subprocess
from typing import Dict, Any, List, Set
import time

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
import requests
import uvicorn

app = FastAPI(title="Self-Healing Webhook")

ANSIBLE_PLAYBOOK_PATH = os.getenv("ANSIBLE_PLAYBOOK_PATH", "/ansible/restart_container.yml")
ANSIBLE_INVENTORY_PATH = os.getenv("ANSIBLE_INVENTORY_PATH", "/ansible/inventory.ini")
DEFAULT_CONTAINER_NAME = os.getenv("DEFAULT_CONTAINER_NAME", "nginx")
NOTIFICATION_SERVICE_URL = os.getenv("NOTIFICATION_SERVICE_URL", "http://notifications:5002")

# Recovery strategies for different alert types
RECOVERY_STRATEGIES = {
    # Service Down Alerts
    "EcommerceFrontendDown": {"action": "restart", "container": "ecommerce-frontend"},
    "EcommerceAPIDown": {"action": "restart", "container": "ecommerce-api"},
    "AuthServiceDown": {"action": "restart", "container": "ecommerce-auth"},
    "ProductServiceDown": {"action": "restart", "container": "ecommerce-product"},
    "CartServiceDown": {"action": "restart", "container": "ecommerce-cart"},
    "PaymentServiceDown": {"action": "restart", "container": "ecommerce-payment"},
    "AnalyticsServiceDown": {"action": "restart", "container": "ecommerce-analytics"},
    "NginxDown": {"action": "restart", "container": "ecommerce-nginx"},
    "WebhookDown": {"action": "restart", "container": "webhook"},
    "NotificationServiceDown": {"action": "restart", "container": "ecommerce-notifications"},
    "DatabaseConnectionIssues": {"action": "restart", "container": "ecommerce-postgres"},
    "PrometheusDown": {"action": "restart", "container": "ecommerce-prometheus"},
    "AlertmanagerDown": {"action": "restart", "container": "ecommerce-alertmanager"},
    "GrafanaDown": {"action": "restart", "container": "ecommerce-grafana"},
    
    # Performance and Resource Alerts
    "ContainerCrashLoop": {"action": "recreate", "container": None},
    "CriticalCPUUsage": {"action": "scale", "container": None},
    "CriticalMemoryUsage": {"action": "cleanup", "container": None},
    "CriticalDiskUsage": {"action": "cleanup", "container": None},
    "HighResponseTime": {"action": "scale", "container": None},
    "CriticalResponseTime": {"action": "scale", "container": "ecommerce-api"},
    
    # Advanced Error Detection and Recovery
    "NetworkConnectivityIssue": {"action": "restart", "container": "all"},
    "ServiceStartupFailure": {"action": "recreate", "container": None},
    "MemoryLeakDetected": {"action": "restart", "container": None},
    "CPUSpikeDetected": {"action": "scale", "container": None},
    "DiskIOIssues": {"action": "cleanup", "container": None},
    "ServiceResponseTimeDegradation": {"action": "scale", "container": None},
    "DatabaseConnectionPoolExhaustion": {"action": "restart", "container": "ecommerce-postgres"},
    "ServiceVersionMismatch": {"action": "restart", "container": None},
    "ResourceStarvation": {"action": "scale", "container": None},
    "ServiceHealthDegradation": {"action": "restart", "container": None},
    "AutoScalingTrigger": {"action": "scale", "container": None},
    "ServiceIsolationRequired": {"action": "isolate", "container": None},
    "ServiceDependencyIssue": {"action": "restart", "container": "all"},
    "HighErrorRate": {"action": "restart", "container": None},
    "ServiceHealthCheckFailure": {"action": "restart", "container": None},
}

def run_ansible_playbook(playbook: str, extra_vars: Dict[str, Any] = None) -> subprocess.CompletedProcess:
    """Run an Ansible playbook with optional extra variables"""
    command = [
        "ansible-playbook",
        "-i",
        ANSIBLE_INVENTORY_PATH,
        playbook,
    ]
    
    if extra_vars:
        for key, value in extra_vars.items():
            command.extend(["-e", f"{key}={value}"])
    
    return subprocess.run(command, capture_output=True, text=True, check=False)

def run_ansible_restart(container_name: str, recovery_action: str = "restart") -> subprocess.CompletedProcess:
    """Run the restart container playbook with specific recovery action"""
    return run_ansible_playbook(
        ANSIBLE_PLAYBOOK_PATH,
        {
            "container_name": container_name,
            "recovery_action": recovery_action
        }
    )

def run_ansible_scale(service_name: str, scale_action: str = "up", target_replicas: int = 2) -> subprocess.CompletedProcess:
    """Run the scale service playbook"""
    return run_ansible_playbook(
        "/ansible/scale_service.yml",
        {
            "service_name": service_name,
            "scale_action": scale_action,
            "target_replicas": target_replicas
        }
    )

def run_ansible_cleanup(container_name: str = "all", action: str = "cleanup") -> subprocess.CompletedProcess:
    """Run the resource cleanup playbook"""
    return run_ansible_playbook(
        "/ansible/clear_resources.yml",
        {
            "container_name": container_name,
            "action": action
        }
    )

def run_ansible_isolate(container_name: str) -> subprocess.CompletedProcess:
    """Run the service isolation playbook"""
    return run_ansible_playbook(
        "/ansible/isolate_service.yml",
        {
            "container_name": container_name,
            "action": "isolate"
        }
    )

def determine_recovery_action(alert_name: str, severity: str, service: str = None) -> Dict[str, Any]:
    """Determine the appropriate recovery action based on alert type and severity"""
    
    # Check if we have a specific strategy for this alert
    if alert_name in RECOVERY_STRATEGIES:
        strategy = RECOVERY_STRATEGIES[alert_name]
        return {
            "playbook": strategy["action"],
            "container": strategy["container"] or service,
            "extra_params": {}
        }
    
    # Default strategies based on severity and service
    if severity == "critical":
        if service in ["frontend", "api", "auth", "product", "cart", "payment", "analytics"]:
            return {
                "playbook": "restart",
                "container": service,
                "extra_params": {"recovery_action": "restart"}
            }
        elif service == "database":
            return {
                "playbook": "restart",
                "container": "postgres",
                "extra_params": {"recovery_action": "restart"}
            }
        else:
            return {
                "playbook": "restart",
                "container": service or DEFAULT_CONTAINER_NAME,
                "extra_params": {"recovery_action": "restart"}
            }
    
    elif severity == "warning":
        if "CPU" in alert_name or "Memory" in alert_name or "Disk" in alert_name:
            return {
                "playbook": "cleanup",
                "container": "all",
                "extra_params": {"action": "cleanup"}
            }
        else:
            return {
                "playbook": "restart",
                "container": service or DEFAULT_CONTAINER_NAME,
                "extra_params": {"recovery_action": "restart"}
            }
    
    # Default fallback
    return {
        "playbook": "restart",
        "container": service or DEFAULT_CONTAINER_NAME,
        "extra_params": {"recovery_action": "restart"}
    }

def send_notification(alert_data: Dict[str, Any], notification_type: str = "email"):
    """Send notification via the notification service"""
    try:
        # Extract alert information
        alert_name = alert_data.get("labels", {}).get("alertname", "Unknown Alert")
        service = alert_data.get("labels", {}).get("service", "Unknown Service")
        severity = alert_data.get("labels", {}).get("severity", "unknown")
        summary = alert_data.get("annotations", {}).get("summary", "No summary")
        description = alert_data.get("annotations", {}).get("description", "No description")
        
        # Create notification message
        if notification_type == "whatsapp":
            message = f"""🚨 {alert_name.upper()}
Service: {service}
Severity: {severity}
Summary: {summary}
Description: {description}

The system will attempt automatic recovery."""
            
            notification_payload = {
                "type": "whatsapp",
                "message": message,
                "recipients": {
                    "whatsapp": ["+9022296145"]  # Your actual WhatsApp number
                }
            }
        else:  # email
            subject = f"🚨 {severity.upper()} ALERT: {alert_name}"
            message = f"""Alert: {alert_name}
Service: {service}
Severity: {severity}
Summary: {summary}
Description: {description}

The system will attempt automatic recovery."""
            
            notification_payload = {
                "type": "email",
                "subject": subject,
                "message": message,
                "recipients": {
                    "email": ["tohid@gmail.com"]  # Your actual email
                }
            }
        
        # Send notification
        response = requests.post(
            f"{NOTIFICATION_SERVICE_URL}/notify",
            json=notification_payload,
            timeout=10
        )
        
        if response.status_code == 200:
            print(f"Notification sent successfully: {response.json()}")
        else:
            print(f"Failed to send notification: {response.text}")
            
    except Exception as e:
        print(f"Error sending notification: {str(e)}")

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/healthz")
def healthz():
    return {"status": "ok"}

@app.post("/alert")
async def handle_alert(request: Request):
    payload: Dict[str, Any] = await request.json()
    status = payload.get("status", "")
    alerts: List[Dict[str, Any]] = payload.get("alerts", [])

    # Only act on firing alerts
    if status != "firing" and not any(a.get("status") == "firing" for a in alerts):
        return JSONResponse({"message": "ignored (not firing)"}, status_code=202)

    recovery_results = {}
    
    for alert in alerts:
        if alert.get("status") != "firing":
            continue
            
        labels = alert.get("labels", {})
        alert_name = labels.get("alertname", "")
        severity = labels.get("severity", "")
        service = labels.get("service", "")
        container_name = labels.get("container_name", "")
        
        # Determine recovery action
        recovery_plan = determine_recovery_action(alert_name, severity, service or container_name)
        
        print(f"Recovery plan for {alert_name}: {recovery_plan}")
        
        # Execute recovery action
        if recovery_plan["playbook"] == "restart":
            result = run_ansible_restart(
                recovery_plan["container"], 
                recovery_plan["extra_params"].get("recovery_action", "restart")
            )
            recovery_results[alert_name] = {
                "action": "restart",
                "container": recovery_plan["container"],
                "returncode": result.returncode,
                "stdout": result.stdout[-2000:],
                "stderr": result.stderr[-2000:],
            }
            
        elif recovery_plan["playbook"] == "scale":
            # Scale up the service
            result = run_ansible_scale(
                recovery_plan["container"] or "api",
                "up",
                2  # Scale to 2 replicas
            )
            recovery_results[alert_name] = {
                "action": "scale",
                "service": recovery_plan["container"] or "api",
                "returncode": result.returncode,
                "stdout": result.stdout[-2000:],
                "stderr": result.stderr[-2000:],
            }
            
        elif recovery_plan["playbook"] == "cleanup":
            result = run_ansible_cleanup(
                recovery_plan["container"],
                recovery_plan["extra_params"].get("action", "cleanup")
            )
            recovery_results[alert_name] = {
                "action": "cleanup",
                "target": recovery_plan["container"],
                "returncode": result.returncode,
                "stdout": result.stdout[-2000:],
                "stderr": result.stderr[-2000:],
            }
            
        elif recovery_plan["playbook"] == "recreate":
            result = run_ansible_restart(
                recovery_plan["container"] or service,
                "recreate"
            )
            recovery_results[alert_name] = {
                "action": "recreate",
                "container": recovery_plan["container"] or service,
                "returncode": result.returncode,
                "stdout": result.stdout[-2000:],
                "stderr": result.stderr[-2000:],
            }
            
        elif recovery_plan["playbook"] == "isolate":
            result = run_ansible_isolate(
                recovery_plan["container"] or service
            )
            recovery_results[alert_name] = {
                "action": "isolate",
                "container": recovery_plan["container"] or service,
                "returncode": result.returncode,
                "stdout": result.stdout[-2000:],
                "stderr": result.stderr[-2000:],
            }
        
        # Send notifications for critical alerts (completely non-blocking)
        if severity == "critical":
            # Send notifications in background without affecting the main flow
            import threading
            def send_notifications_async():
                try:
                    send_notification(alert, "email")
                except Exception as e:
                    print(f"Failed to send email notification: {str(e)}")
                try:
                    send_notification(alert, "whatsapp")
                except Exception as e:
                    print(f"Failed to send WhatsApp notification: {str(e)}")
            
            # Start notification thread and don't wait for it
            notification_thread = threading.Thread(target=send_notifications_async)
            notification_thread.daemon = True
            notification_thread.start()

    if not recovery_results:
        return JSONResponse({"message": "no actionable alerts"}, status_code=202)

    # Wait a bit for recovery actions to take effect
    time.sleep(5)
    
    http_status = 200 if all(r["returncode"] == 0 for r in recovery_results.values()) else 500
    return JSONResponse({
        "recovery_actions": recovery_results,
        "summary": f"Executed {len(recovery_results)} recovery actions"
    }, status_code=http_status)

@app.post("/notify")
async def handle_notification(request: Request):
    """Handle notification requests from Alertmanager"""
    try:
        payload: Dict[str, Any] = await request.json()
        notification_type = payload.get("type", "email")
        message = payload.get("message", "")
        recipients = payload.get("recipients", [])
        subject = payload.get("subject", "Alert Notification")
        
        # Convert recipients list to the expected format
        if isinstance(recipients, list):
            if notification_type == "whatsapp":
                recipients = {"whatsapp": recipients}
            else:
                recipients = {"email": recipients}
        
        notification_payload = {
            "type": notification_type,
            "message": message,
            "recipients": recipients,
            "subject": subject
        }
        
        # Forward to notification service
        response = requests.post(
            f"{NOTIFICATION_SERVICE_URL}/notify",
            json=notification_payload,
            timeout=10
        )
        
        if response.status_code == 200:
            return JSONResponse({"status": "success", "message": "Notification sent"})
        else:
            return JSONResponse({"error": "Failed to send notification"}, status_code=500)
            
    except Exception as e:
        return JSONResponse({"error": str(e)}, status_code=500)

@app.post("/manual-recovery")
async def manual_recovery(request: Request):
    """Manual recovery endpoint for testing and manual intervention"""
    try:
        payload: Dict[str, Any] = await request.json()
        action = payload.get("action", "restart")
        target = payload.get("target", "nginx")
        
        if action == "restart":
            result = run_ansible_restart(target, "restart")
        elif action == "recreate":
            result = run_ansible_restart(target, "recreate")
        elif action == "scale":
            scale_action = payload.get("scale_action", "up")
            replicas = payload.get("replicas", 2)
            result = run_ansible_scale(target, scale_action, replicas)
        elif action == "cleanup":
            result = run_ansible_cleanup(target, "cleanup")
        else:
            return JSONResponse({"error": f"Unknown action: {action}"}, status_code=400)
        
        return JSONResponse({
            "action": action,
            "target": target,
            "returncode": result.returncode,
            "stdout": result.stdout[-1000:],
            "stderr": result.stderr[-1000:],
        })
        
    except Exception as e:
        return JSONResponse({"error": str(e)}, status_code=500)

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=5001)


