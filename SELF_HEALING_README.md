# 🔄 Self-Healing Infrastructure System

## Overview

This self-healing infrastructure system provides comprehensive monitoring, alerting, and automatic recovery for your e-commerce platform. It goes beyond simple container restarts to handle various failure scenarios intelligently.

## 🚀 What's New - Enhanced Self-Healing

### Previous Limitations
- Only handled NGINX failures
- Basic restart functionality
- Limited recovery strategies

### New Capabilities
- **Intelligent Recovery**: Different strategies for different failure types
- **Auto-scaling**: Automatically scale services under high load
- **Resource Management**: Clean up resources when under pressure
- **Comprehensive Monitoring**: Monitor all services, not just NGINX
- **Manual Control**: Dashboard for manual intervention
- **Advanced Alerts**: Catch issues before they become critical

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Prometheus    │    │  Alertmanager   │    │     Webhook     │
│   (Monitoring)  │───▶│   (Alerting)    │───▶│  (Self-Healing) │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │                       │
                                ▼                       ▼
                       ┌─────────────────┐    ┌─────────────────┐
                       │   Ansible      │    │   Dashboard     │
                       │ (Automation)   │    │  (Monitoring)   │
                       └─────────────────┘    └─────────────────┘
```

## 📊 Enhanced Monitoring & Alerts

### New Alert Types

#### Service Health Alerts
- **EcommerceFrontendDown**: Frontend service unavailable
- **AuthServiceDown**: Authentication service down
- **ProductServiceDown**: Product catalog service down
- **CartServiceDown**: Shopping cart service down
- **PaymentServiceDown**: Payment processing down
- **AnalyticsServiceDown**: Analytics service down

#### Performance Alerts
- **HighResponseTime**: Response time > 2 seconds
- **CriticalResponseTime**: Response time > 5 seconds
- **HighCPUUsage**: CPU usage > 80%
- **CriticalCPUUsage**: CPU usage > 95%
- **HighMemoryUsage**: Memory usage > 85%
- **CriticalMemoryUsage**: Memory usage > 95%

#### Resource Alerts
- **HighDiskUsage**: Disk usage > 85%
- **CriticalDiskUsage**: Disk usage > 95%
- **ContainerRestarting**: Frequent container restarts
- **ContainerCrashLoop**: Container in crash loop

#### Dependency Alerts
- **DatabaseConnectionIssues**: Database connectivity problems
- **ServiceDependencyIssue**: Multiple dependent services down

## 🔧 Recovery Strategies

### 1. **Restart Strategy** (Default)
- **When**: Service is down or unhealthy
- **Action**: Graceful restart of the container
- **Use Case**: Temporary failures, memory leaks, stuck processes

### 2. **Recreate Strategy** (Aggressive)
- **When**: Container in crash loop or persistent failures
- **Action**: Remove and recreate container with fresh state
- **Use Case**: Corrupted containers, persistent errors

### 3. **Scale Strategy** (Performance)
- **When**: High response time or CPU usage
- **Action**: Scale up service to handle increased load
- **Use Case**: Traffic spikes, performance degradation

### 4. **Cleanup Strategy** (Resource)
- **When**: High memory/disk usage
- **Action**: Clean up unused resources, optimize containers
- **Use Case**: Resource pressure, system optimization

## 🎛️ Manual Recovery Controls

### Dashboard Features
- **Real-time Status**: Live monitoring of all services
- **Manual Recovery**: Execute recovery actions manually
- **Service Selection**: Choose specific services to recover
- **Action Selection**: Restart, recreate, scale, or cleanup
- **Live Logs**: Monitor recovery actions in real-time

### Manual Recovery Endpoint
```bash
POST /manual-recovery
{
  "action": "restart|recreate|scale|cleanup",
  "target": "service-name",
  "scale_action": "up|down",  # for scale action
  "replicas": 2               # for scale action
}
```

## 📁 File Structure

```
Self-Healing-Infrastructure/
├── ansible/
│   ├── restart_container.yml      # Basic container recovery
│   ├── scale_service.yml          # Service scaling
│   ├── clear_resources.yml        # Resource cleanup
│   └── inventory.ini              # Ansible inventory
├── prometheus/
│   ├── alerts.yml                 # Enhanced alerting rules
│   └── prometheus.yml             # Monitoring configuration
├── webhook/
│   ├── app.py                     # Enhanced webhook service
│   └── Dockerfile                 # Ansible-enabled container
├── self-healing-dashboard.html    # Monitoring dashboard
└── SELF_HEALING_README.md         # This documentation
```

## 🚀 Getting Started

### 1. Start the Infrastructure
```bash
docker-compose up -d
```

### 2. Access the Dashboard
Open `self-healing-dashboard.html` in your browser to monitor services.

### 3. Test Self-Healing
```bash
# Test manual recovery
curl -X POST http://localhost:5001/manual-recovery \
  -H "Content-Type: application/json" \
  -d '{"action": "restart", "target": "nginx"}'

# Test scaling
curl -X POST http://localhost:5001/manual-recovery \
  -H "Content-Type: application/json" \
  -d '{"action": "scale", "target": "api", "replicas": 3}'
```

## 🔍 How It Works

### 1. **Monitoring Phase**
- Prometheus scrapes metrics from all services
- Blackbox exporter checks HTTP endpoints
- Node exporter monitors system resources

### 2. **Alerting Phase**
- Alertmanager evaluates alert rules
- Sends notifications via email/WhatsApp
- Triggers webhook for automatic recovery

### 3. **Recovery Phase**
- Webhook analyzes alert type and severity
- Determines appropriate recovery strategy
- Executes Ansible playbook for recovery
- Monitors recovery success

### 4. **Verification Phase**
- Checks if recovery was successful
- Logs all actions for audit trail
- Sends success/failure notifications

## 📈 Recovery Scenarios

### Scenario 1: Service Down
```
Alert: AuthServiceDown (Critical)
Strategy: Restart
Action: Restart auth container
Result: Service restored in ~30 seconds
```

### Scenario 2: High Load
```
Alert: CriticalResponseTime (Critical)
Strategy: Scale
Action: Scale API service to 2 replicas
Result: Response time improved, load distributed
```

### Scenario 3: Resource Pressure
```
Alert: CriticalMemoryUsage (Warning)
Strategy: Cleanup
Action: Remove unused containers, optimize resources
Result: Memory freed, system stabilized
```

### Scenario 4: Crash Loop
```
Alert: ContainerCrashLoop (Critical)
Strategy: Recreate
Action: Remove and recreate container
Result: Fresh container with clean state
```

## 🛠️ Customization

### Adding New Recovery Strategies
1. Create new Ansible playbook in `ansible/`
2. Add strategy to `RECOVERY_STRATEGIES` in `webhook/app.py`
3. Implement recovery logic in webhook service

### Custom Alert Rules
1. Add new rules to `prometheus/alerts.yml`
2. Ensure proper labels for service identification
3. Test with manual alert triggering

### Service-Specific Recovery
```python
# In webhook/app.py
RECOVERY_STRATEGIES = {
    "CustomAlert": {
        "action": "custom_action",
        "container": "service_name"
    }
}
```

## 📊 Monitoring & Metrics

### Key Metrics
- **Service Uptime**: Percentage of time services are healthy
- **Recovery Time**: Time from alert to service restoration
- **Recovery Success Rate**: Percentage of successful recoveries
- **Resource Utilization**: CPU, memory, disk usage trends

### Dashboard Views
- **Service Status**: Real-time health of all services
- **Recovery Actions**: Log of all recovery attempts
- **System Resources**: Current resource utilization
- **Alert History**: Timeline of alerts and actions

## 🔒 Security Considerations

### Access Control
- Webhook service runs with minimal privileges
- Docker socket access limited to container operations
- Ansible playbooks are read-only mounted

### Audit Logging
- All recovery actions are logged
- Recovery results are stored and accessible
- Manual interventions are tracked

## 🚨 Troubleshooting

### Common Issues

#### Ansible Playbook Failures
```bash
# Check Ansible installation
docker exec webhook ansible --version

# Test playbook manually
docker exec webhook ansible-playbook -i /ansible/inventory.ini /ansible/restart_container.yml -e "container_name=nginx"
```

#### Recovery Not Triggering
1. Check Alertmanager configuration
2. Verify webhook endpoint accessibility
3. Review alert labels and severity

#### Service Not Recovering
1. Check container logs
2. Verify Ansible playbook execution
3. Review resource constraints

### Debug Commands
```bash
# Check webhook logs
docker logs webhook

# Test webhook health
curl http://localhost:5001/health

# Check Ansible playbooks
docker exec webhook ls -la /ansible/
```

## 🔮 Future Enhancements

### Planned Features
- **Machine Learning**: Predict failures before they happen
- **Rolling Updates**: Zero-downtime service updates
- **Circuit Breakers**: Prevent cascade failures
- **Chaos Engineering**: Proactive failure testing
- **Cost Optimization**: Automatic resource scaling based on usage

### Integration Possibilities
- **Kubernetes**: Native Kubernetes operator
- **Cloud Providers**: AWS, Azure, GCP integration
- **CI/CD**: Automated deployment with health checks
- **ChatOps**: Slack/Discord integration for team notifications

## 📚 Additional Resources

### Documentation
- [Prometheus Alerting](https://prometheus.io/docs/alerting/latest/overview/)
- [Ansible Documentation](https://docs.ansible.com/)
- [Docker Health Checks](https://docs.docker.com/engine/reference/builder/#healthcheck)

### Best Practices
- Start with simple restart strategies
- Gradually add more sophisticated recovery
- Monitor recovery success rates
- Document custom recovery procedures
- Regular testing of recovery mechanisms

---

## 🎯 Summary

This enhanced self-healing system transforms your infrastructure from reactive to proactive:

- **Before**: Only restarted NGINX when completely down
- **After**: Intelligently handles 20+ failure scenarios with appropriate recovery strategies

The system now provides:
- ✅ **Comprehensive Monitoring**: All services, not just NGINX
- ✅ **Intelligent Recovery**: Right action for the right problem
- ✅ **Auto-scaling**: Handle traffic spikes automatically
- ✅ **Resource Management**: Keep system healthy under pressure
- ✅ **Manual Control**: Dashboard for human intervention
- ✅ **Real-time Visibility**: Live status and recovery logs

Your e-commerce platform is now truly resilient and self-healing! 🚀
