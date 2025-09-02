from flask import Flask, request, jsonify
import requests
import json
import os

app = Flask(__name__)

SLACK_WEBHOOK_URL = os.getenv('SLACK_WEBHOOK_URL', 'https://hooks.slack.com/services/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')

@app.route('/health')
def health():
    return jsonify({"status": "healthy"})

@app.route('/notify', methods=['POST'])
def notify():
    try:
        data = request.get_json()
        
        # Extract alert information
        alerts = data.get('alerts', [])
        
        for alert in alerts:
            alertname = alert.get('labels', {}).get('alertname', 'Unknown Alert')
            service = alert.get('labels', {}).get('service', 'Unknown Service')
            severity = alert.get('labels', {}).get('severity', 'warning')
            status = alert.get('status', 'firing')
            
            # Get annotations
            summary = alert.get('annotations', {}).get('summary', 'No summary available')
            description = alert.get('annotations', {}).get('description', 'No description available')
            
            # Create Slack message
            if status == 'firing':
                emoji = '🚨' if severity == 'critical' else '⚠️'
                color = '#ff0000' if severity == 'critical' else '#ffa500'
                title = f"{emoji} ALERT: {alertname}"
            else:
                emoji = '✅'
                color = '#00ff00'
                title = f"{emoji} RESOLVED: {alertname}"
            
            slack_message = {
                "channel": "#alerts",
                "text": title,
                "attachments": [
                    {
                        "color": color,
                        "fields": [
                            {
                                "title": "Service",
                                "value": service,
                                "short": True
                            },
                            {
                                "title": "Severity",
                                "value": severity.upper(),
                                "short": True
                            },
                            {
                                "title": "Summary",
                                "value": summary,
                                "short": False
                            },
                            {
                                "title": "Description",
                                "value": description,
                                "short": False
                            }
                        ],
                        "footer": "Self-Healing Infrastructure"
                    }
                ]
            }
            
            # Send to Slack
            response = requests.post(
                SLACK_WEBHOOK_URL,
                json=slack_message,
                headers={'Content-Type': 'application/json'}
            )
            
            if response.status_code != 200:
                print(f"Failed to send Slack message: {response.status_code} - {response.text}")
        
        return jsonify({"status": "success", "message": f"Processed {len(alerts)} alerts"})
        
    except Exception as e:
        print(f"Error processing notification: {str(e)}")
        return jsonify({"status": "error", "message": str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5003, debug=True)
