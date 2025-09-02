import os
import smtplib
import requests
import logging
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime
from typing import Dict, Any, List, Optional
from fastapi import FastAPI, HTTPException, BackgroundTasks
from pydantic import BaseModel
import json

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

app = FastAPI(title="Self-Healing Notification Service")

# Configuration from environment variables
EMAIL_SMTP_SERVER = os.getenv("EMAIL_SMTP_SERVER", "smtp.gmail.com")
EMAIL_SMTP_PORT = int(os.getenv("EMAIL_SMTP_PORT", "587"))
EMAIL_USERNAME = os.getenv("EMAIL_USERNAME", "")
EMAIL_PASSWORD = os.getenv("EMAIL_PASSWORD", "")
EMAIL_FROM = os.getenv("EMAIL_FROM", "")

TWILIO_ACCOUNT_SID = os.getenv("TWILIO_ACCOUNT_SID", "")
TWILIO_AUTH_TOKEN = os.getenv("TWILIO_AUTH_TOKEN", "")
TWILIO_WHATSAPP_FROM = os.getenv("TWILIO_WHATSAPP_FROM", "")

# Default recipients
DEFAULT_EMAIL_RECIPIENTS = os.getenv("ALERT_EMAIL_RECIPIENTS", "admin@yourdomain.com").split(",")
DEFAULT_WHATSAPP_RECIPIENTS = os.getenv("ALERT_WHATSAPP_RECIPIENTS", "+1234567890").split(",")

# Pydantic models
class EmailNotification(BaseModel):
    subject: str
    message: str
    recipients: Optional[List[str]] = None
    html: bool = True

class WhatsAppNotification(BaseModel):
    message: str
    recipients: Optional[List[str]] = None

class NotificationResponse(BaseModel):
    status: str
    message: str
    details: Optional[Dict[str, Any]] = None

class HealthResponse(BaseModel):
    status: str
    email_configured: bool
    whatsapp_configured: bool
    timestamp: str

def send_email_notification(notification: EmailNotification) -> Dict[str, Any]:
    """Send email notification via SMTP"""
    try:
        if not EMAIL_USERNAME or not EMAIL_PASSWORD:
            raise Exception("Email credentials not configured")
        
        recipients = notification.recipients or DEFAULT_EMAIL_RECIPIENTS
        
        # Create message
        msg = MIMEMultipart('alternative')
        msg['From'] = EMAIL_FROM or EMAIL_USERNAME
        msg['To'] = ", ".join(recipients)
        msg['Subject'] = notification.subject
        
        if notification.html:
            # HTML version
            html_content = f"""
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body {{ font-family: Arial, sans-serif; margin: 20px; }}
                    .alert {{ background-color: #f8d7da; border: 1px solid #f5c6cb; padding: 15px; border-radius: 5px; }}
                    .header {{ color: #721c24; font-size: 18px; font-weight: bold; margin-bottom: 10px; }}
                    .content {{ color: #721c24; }}
                    .footer {{ margin-top: 20px; font-size: 12px; color: #6c757d; }}
                </style>
            </head>
            <body>
                <div class="alert">
                    <div class="header">🚨 {notification.subject}</div>
                    <div class="content">{notification.message}</div>
                </div>
                <div class="footer">
                    Sent by Self-Healing Infrastructure at {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}
                </div>
            </body>
            </html>
            """
            msg.attach(MIMEText(html_content, 'html'))
        else:
            # Plain text version
            text_content = f"{notification.subject}\n\n{notification.message}\n\nSent at {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}"
            msg.attach(MIMEText(text_content, 'plain'))
        
        # Send email
        with smtplib.SMTP(EMAIL_SMTP_SERVER, EMAIL_SMTP_PORT) as server:
            server.starttls()
            server.login(EMAIL_USERNAME, EMAIL_PASSWORD)
            server.send_message(msg)
        
        logger.info(f"Email sent successfully to {recipients}")
        return {
            "status": "success",
            "recipients": recipients,
            "message": "Email sent successfully"
        }
        
    except Exception as e:
        logger.error(f"Failed to send email: {str(e)}")
        raise Exception(f"Email delivery failed: {str(e)}")

def send_whatsapp_notification(notification: WhatsAppNotification) -> Dict[str, Any]:
    """Send WhatsApp notification via Twilio"""
    try:
        if not TWILIO_ACCOUNT_SID or not TWILIO_AUTH_TOKEN:
            raise Exception("Twilio credentials not configured")
        
        recipients = notification.recipients or DEFAULT_WHATSAPP_RECIPIENTS
        successful_sends = []
        failed_sends = []
        
        for recipient in recipients:
            try:
                # Format recipient number
                if not recipient.startswith('whatsapp:'):
                    recipient = f"whatsapp:{recipient}"
                
                # Twilio WhatsApp API endpoint
                url = f"https://api.twilio.com/2010-04-01/Accounts/{TWILIO_ACCOUNT_SID}/Messages.json"
                
                payload = {
                    'From': TWILIO_WHATSAPP_FROM,
                    'To': recipient,
                    'Body': notification.message
                }
                
                response = requests.post(
                    url,
                    data=payload,
                    auth=(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN),
                    timeout=30
                )
                
                if response.status_code == 201:
                    successful_sends.append(recipient)
                    logger.info(f"WhatsApp message sent successfully to {recipient}")
                else:
                    failed_sends.append(recipient)
                    logger.error(f"Failed to send WhatsApp to {recipient}: {response.text}")
                    
            except Exception as e:
                failed_sends.append(recipient)
                logger.error(f"Error sending WhatsApp to {recipient}: {str(e)}")
        
        if successful_sends and not failed_sends:
            return {
                "status": "success",
                "recipients": successful_sends,
                "message": "All WhatsApp messages sent successfully"
            }
        elif successful_sends and failed_sends:
            return {
                "status": "partial",
                "successful": successful_sends,
                "failed": failed_sends,
                "message": "Some WhatsApp messages failed to send"
            }
        else:
            raise Exception("All WhatsApp messages failed to send")
            
    except Exception as e:
        logger.error(f"Failed to send WhatsApp: {str(e)}")
        raise Exception(f"WhatsApp delivery failed: {str(e)}")

@app.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint"""
    return HealthResponse(
        status="healthy",
        email_configured=bool(EMAIL_USERNAME and EMAIL_PASSWORD),
        whatsapp_configured=bool(TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN),
        timestamp=datetime.now().isoformat()
    )

@app.post("/notify/email", response_model=NotificationResponse)
async def notify_email(notification: EmailNotification, background_tasks: BackgroundTasks):
    """Send email notification"""
    try:
        # Send email in background
        background_tasks.add_task(send_email_notification, notification)
        
        return NotificationResponse(
            status="success",
            message="Email notification queued for delivery",
            details={"recipients": notification.recipients or DEFAULT_EMAIL_RECIPIENTS}
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/notify/whatsapp", response_model=NotificationResponse)
async def notify_whatsapp(notification: WhatsAppNotification, background_tasks: BackgroundTasks):
    """Send WhatsApp notification"""
    try:
        # Send WhatsApp in background
        background_tasks.add_task(send_whatsapp_notification, notification)
        
        return NotificationResponse(
            status="success",
            message="WhatsApp notification queued for delivery",
            details={"recipients": notification.recipients or DEFAULT_WHATSAPP_RECIPIENTS}
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/notify", response_model=NotificationResponse)
async def notify_all(notification: Dict[str, Any], background_tasks: BackgroundTasks):
    """Send notification to all channels"""
    try:
        notification_type = notification.get("type", "both")
        message = notification.get("message", "")
        recipients = notification.get("recipients", {})
        
        results = {}
        
        if notification_type in ["email", "both"]:
            email_notification = EmailNotification(
                subject=notification.get("subject", "Alert Notification"),
                message=message,
                recipients=recipients.get("email"),
                html=True
            )
            background_tasks.add_task(send_email_notification, email_notification)
            results["email"] = "queued"
        
        if notification_type in ["whatsapp", "both"]:
            whatsapp_notification = WhatsAppNotification(
                message=message,
                recipients=recipients.get("whatsapp")
            )
            background_tasks.add_task(send_whatsapp_notification, whatsapp_notification)
            results["whatsapp"] = "queued"
        
        return NotificationResponse(
            status="success",
            message="Notifications queued for delivery",
            details=results
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/test/email")
async def test_email():
    """Test email functionality"""
    try:
        test_notification = EmailNotification(
            subject="🧪 Email Test - Self-Healing Infrastructure",
            message="This is a test email to verify the notification service is working correctly.",
            recipients=DEFAULT_EMAIL_RECIPIENTS
        )
        
        result = send_email_notification(test_notification)
        return {"status": "success", "message": "Test email sent successfully", "details": result}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Test email failed: {str(e)}")

@app.post("/test/whatsapp")
async def test_whatsapp():
    """Test WhatsApp functionality"""
    try:
        test_notification = WhatsAppNotification(
            message="🧪 WhatsApp Test - Self-Healing Infrastructure\n\nThis is a test message to verify the notification service is working correctly.",
            recipients=DEFAULT_WHATSAPP_RECIPIENTS
        )
        
        result = send_whatsapp_notification(test_notification)
        return {"status": "success", "message": "Test WhatsApp sent successfully", "details": result}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Test WhatsApp failed: {str(e)}")

@app.get("/config")
async def get_config():
    """Get current configuration (without sensitive data)"""
    return {
        "email": {
            "smtp_server": EMAIL_SMTP_SERVER,
            "smtp_port": EMAIL_SMTP_PORT,
            "username": EMAIL_USERNAME[:3] + "***" if EMAIL_USERNAME else None,
            "from": EMAIL_FROM,
            "configured": bool(EMAIL_USERNAME and EMAIL_PASSWORD)
        },
        "whatsapp": {
            "account_sid": TWILIO_ACCOUNT_SID[:3] + "***" if TWILIO_ACCOUNT_SID else None,
            "configured": bool(TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN)
        },
        "default_recipients": {
            "email": DEFAULT_EMAIL_RECIPIENTS,
            "whatsapp": DEFAULT_WHATSAPP_RECIPIENTS
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5003)
