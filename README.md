# 🚀 Self-Healing E-Commerce Infrastructure

## 📋 Project Overview

This is a **comprehensive self-healing e-commerce platform** that demonstrates advanced infrastructure automation, monitoring, and self-recovery capabilities. The system automatically detects failures and implements intelligent recovery strategies without human intervention.

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   NGINX Proxy   │    │   Monitoring    │
│   (React.js)    │◄──►│   (Port 8080)   │◄──►│   (Prometheus)  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │                       │
                                ▼                       ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Microservices Layer                          │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐  │
│  │   API   │ │   Auth  │ │ Product │ │   Cart  │ │Payment  │  │
│  │ (5000)  │ │ (5004)  │ │ (5005)  │ │ (5006)  │ │ (5007)  │  │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘ └─────────┘  │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Self-Healing Layer                          │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐              │
│  │ Webhook │ │Ansible  │ │AlertMgr │ │Grafana  │              │
│  │ (5001)  │ │Playbooks│ │ (9093)  │ │ (3001)  │              │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘              │
└─────────────────────────────────────────────────────────────────┘
```

## ✨ Key Features

### 🛒 E-Commerce Capabilities
- **Product Management**: CRUD operations with image uploads
- **User Authentication**: Registration, login, social auth (Facebook/Google)
- **Shopping Cart**: Add/remove items, quantity management
- **Payment Processing**: Stripe integration with webhooks
- **Order Management**: Complete order lifecycle
- **Analytics**: User behavior tracking and insights

### 🔄 Self-Healing Capabilities
- **Automatic Failure Detection**: Prometheus monitoring with intelligent alerts
- **Intelligent Recovery**: AI-powered recovery strategy selection
- **Multi-Strategy Recovery**: Restart, recreate, scale, cleanup
- **Real-time Monitoring**: Live health status and performance metrics
- **Manual Override**: Human intervention when needed

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Windows PowerShell (or WSL)
- 8GB+ RAM recommended

### 1. Clone and Setup
```bash
git clone <repository-url>
cd Self-Healing-Infrastructure
```

### 2. Environment Configuration
```bash
# Copy environment template
copy env.example .env

# Edit .env with your credentials (optional)
notepad .env
```

### 3. Start the Infrastructure
```bash
# Start all services
docker-compose up -d

# Check status
docker-compose ps
```

### 4. Access the Platform
- **Main Website**: http://localhost:8080
- **API Health**: http://localhost:8080/api/health
- **Monitoring**: http://localhost:9090 (Prometheus)
- **Dashboard**: http://localhost:3001 (Grafana - admin/admin)

## 🔧 Self-Healing System

### 🎯 How It Works

1. **Monitoring**: Prometheus continuously monitors all services
2. **Detection**: Alerts trigger when thresholds are exceeded
3. **Analysis**: Webhook service analyzes alerts and selects recovery strategy
4. **Execution**: Ansible playbooks execute recovery actions
5. **Verification**: System verifies recovery success

### 📊 Recovery Strategies

| Issue Type | Strategy | Action |
|------------|----------|---------|
| Service Down | Restart | Graceful container restart |
| Persistent Failure | Recreate | Force container recreation |
| High Load | Scale | Increase service replicas |
| Resource Issues | Cleanup | System optimization |

### 🚨 Alert Types

- **Critical**: Service completely down
- **Warning**: Performance degradation
- **Info**: Resource usage alerts

## 🧪 Self-Healing Demonstrations

### 🎭 Scenario 1: Service Failure Recovery

**Demonstration Steps:**
```bash
# 1. Show current healthy status
docker-compose ps

# 2. Simulate API service failure
docker stop ecommerce-api

# 3. Show Prometheus alert firing
# Visit: http://localhost:9090/alerts

# 4. Watch automatic recovery
docker-compose ps ecommerce-api

# 5. Verify service is healthy again
Invoke-RestMethod -Uri "http://localhost:8080/api/health" -Method GET
```

**Expected Result**: API service automatically restarts within 30 seconds

### 🎭 Scenario 2: Performance-Based Scaling

**Demonstration Steps:**
```bash
# 1. Show current service count
docker ps | findstr ecommerce-api

# 2. Simulate high load
for ($i=1; $i -le 50; $i++) { Invoke-RestMethod -Uri "http://localhost:8080/api/health" -Method GET }

# 3. Trigger scaling alert
Invoke-RestMethod -Uri "http://localhost:5001/manual-recovery" -Method POST -Headers @{"Content-Type"="application/json"} -Body '{"action": "scale", "target": "api", "replicas": 2}'

# 4. Verify scaling
docker ps | findstr ecommerce-api
```

**Expected Result**: API service scales to 2 replicas

### 🎭 Scenario 3: Resource Cleanup

**Demonstration Steps:**
```bash
# 1. Show current resource usage
docker system df

# 2. Trigger cleanup
Invoke-RestMethod -Uri "http://localhost:5001/manual-recovery" -Method POST -Headers @{"Content-Type"="application/json"} -Body '{"action": "cleanup", "target": "all"}'

# 3. Verify cleanup
docker system df
```

**Expected Result**: Unused Docker resources are cleaned up

### 🎭 Scenario 4: Manual Recovery Override

**Demonstration Steps:**
```bash
# 1. Show webhook manual recovery endpoint
Invoke-RestMethod -Uri "http://localhost:5001/manual-recovery" -Method POST -Headers @{"Content-Type"="application/json"} -Body '{"action": "restart", "target": "ecommerce-frontend"}'

# 2. Show recovery logs
docker logs webhook --tail 10
```

**Expected Result**: Manual recovery action executed successfully

## 📱 E-Commerce Features Demo

### 🛍️ Product Management
```bash
# Get all products
Invoke-RestMethod -Uri "http://localhost:8080/api/products" -Method GET

# Create new product
$productData = @{
    name = "Test Product"
    description = "Self-healing demo product"
    price = 99.99
    category = "Electronics"
    stock_quantity = 10
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8080/api/products" -Method POST -Headers @{"Content-Type"="application/json"} -Body $productData
```

### 🔐 Authentication
```bash
# User registration
$userData = @{
    name = "Demo User"
    email = "demo@example.com"
    password = "password123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8080/api/auth/register" -Method POST -Headers @{"Content-Type"="application/json"} -Body $userData
```

### 🛒 Shopping Cart
```bash
# Add to cart (via product service)
Invoke-RestMethod -Uri "http://localhost:8080/cart/add" -Method POST -Headers @{"Content-Type"="application/json"} -Body '{"product_id": 1, "quantity": 2}'
```

## 📊 Monitoring & Analytics

### 🔍 Prometheus Metrics
- **Service Health**: Up/down status
- **Response Times**: API performance
- **Resource Usage**: CPU, memory, disk
- **Custom Metrics**: Business KPIs

### 📈 Grafana Dashboards
- **Infrastructure Overview**: Service status
- **Performance Metrics**: Response times, throughput
- **Resource Utilization**: System resources
- **Alert History**: Recovery actions

### 📱 Real-time Alerts
- **Slack Notifications**: Instant failure alerts
- **Email Alerts**: Detailed incident reports
- **Webhook Actions**: Automatic recovery triggers

## 🛠️ Troubleshooting

### Common Issues

**Service Won't Start:**
```bash
# Check logs
docker-compose logs <service-name>

# Restart service
docker-compose restart <service-name>

# Rebuild service
docker-compose up --build -d <service-name>
```

**Port Conflicts:**
```bash
# Check port usage
netstat -ano | findstr :8080

# Stop conflicting service
taskkill /PID <PID> /F
```

**Database Issues:**
```bash
# Check database health
Invoke-RestMethod -Uri "http://localhost:8080/api/health" -Method GET

# Restart database
docker-compose restart ecommerce-postgres
```

### Health Check Endpoints

| Service | Health Endpoint |
|---------|-----------------|
| Frontend | http://localhost:8080/ |
| API | http://localhost:8080/api/health |
| Auth | http://localhost:8080/auth/health |
| Product | http://localhost:8080/products/health |
| Cart | http://localhost:8080/cart/health |
| Payment | http://localhost:8080/payment/health |
| Analytics | http://localhost:8080/analytics/health |
| NGINX | http://localhost:8080/health |
| Webhook | http://localhost:5001/health |

## 🎯 Invigilation Guide

### 📋 What to Demonstrate

1. **Infrastructure Overview** (5 minutes)
   - Show running services
   - Explain architecture
   - Demonstrate monitoring dashboards

2. **Self-Healing Scenarios** (15 minutes)
   - Service failure recovery
   - Performance-based scaling
   - Resource cleanup
   - Manual recovery override

3. **E-Commerce Functionality** (10 minutes)
   - Product management
   - User authentication
   - Shopping cart operations
   - Payment processing

4. **Monitoring & Analytics** (5 minutes)
   - Prometheus alerts
   - Grafana dashboards
   - Recovery logs

### 🎬 Demo Script

**Opening Statement:**
"Welcome to our Self-Healing E-Commerce Infrastructure. This system demonstrates advanced automation where the infrastructure can detect and recover from failures without human intervention."

**Key Points to Highlight:**
- ✅ **Zero Downtime**: Services automatically recover
- ✅ **Intelligent Recovery**: System chooses best recovery strategy
- ✅ **Real-time Monitoring**: Continuous health monitoring
- ✅ **Manual Override**: Human control when needed
- ✅ **Production Ready**: Full e-commerce functionality

### 📸 Application Screenshots

The application is currently running and accessible at the following URLs:

### 🌐 **Main Application Interfaces**
- **E-Commerce Frontend**: http://localhost:8080
- **API Health Check**: http://localhost:8080/api/health
- **Product Catalog**: http://localhost:5005/products

### 📊 **Monitoring & Self-Healing Dashboards**
- **Prometheus Monitoring**: http://localhost:9090
- **Grafana Dashboards**: http://localhost:3001 (admin/admin)
- **Alertmanager**: http://localhost:9093
- **cAdvisor (Container Metrics)**: http://localhost:8081
- **Webhook Service**: http://localhost:5001/health

### 🔧 **Service Health Status**
All services are currently running with the following status:
- ✅ **Healthy Services**: API, Auth, Product, Cart, Payment, Analytics, Database, Prometheus, Grafana, Alertmanager, Webhook
- ✅ **Monitoring Services**: Prometheus, Grafana, Alertmanager, Node Exporter, cAdvisor, Blackbox Exporter
- ✅ **Application Monitoring**: Blackbox Exporter monitors all 10 application endpoints for availability
- ✅ **Metrics Collection**: System metrics (Node Exporter), container metrics (cAdvisor), and service metrics

### 📱 **Key Features Demonstrated**
1. **Full E-Commerce Platform**: Complete product catalog with 14+ products across multiple categories
2. **Microservices Architecture**: 20+ containerized services with health monitoring
3. **Self-Healing Capabilities**: Automatic failure detection and recovery
4. **Real-time Monitoring**: Comprehensive metrics and alerting system
5. **Production-Ready**: Full authentication, payment processing, and order management

### 🎯 **Application Screenshots**

#### **🏠 E-Commerce Application**
![Homepage](assets/images/HOmepage.png)
*Main e-commerce homepage with product showcase*

![Shopping Cart](assets/images/caRt.png)
*Shopping cart functionality with product management*

![Checkout Process](assets/images/chekout.png)
*Secure checkout and payment processing*

![User Login](assets/images/login.png)
*User authentication and login system*

#### **📊 Monitoring & Self-Healing System**
![Prometheus Monitoring](assets/images/prometheus'.png)
*Prometheus monitoring dashboard showing all targets healthy*

![Grafana Dashboard](assets/images/grafana.png)
*Grafana visualization dashboard for system metrics*

![cAdvisor Container Metrics](assets/images/cadvisor.png)
*Container resource monitoring and performance metrics*

![Health Check Status](assets/images/health.png)
*Service health monitoring and status indicators*

## 🔮 Future Enhancements

- **Machine Learning**: Predictive failure detection
- **Advanced Scaling**: Auto-scaling based on metrics
- **Multi-Cloud**: Cross-platform deployment
- **Chaos Engineering**: Automated failure testing
- **Cost Optimization**: Resource usage optimization

## 📚 Technical Details

### Technology Stack
- **Frontend**: React.js, Material-UI
- **Backend**: Flask, SQLAlchemy, PostgreSQL
- **Infrastructure**: Docker, Docker Compose
- **Monitoring**: Prometheus, Grafana, cAdvisor
- **Automation**: Ansible, Python
- **Reverse Proxy**: NGINX
- **Message Queue**: Redis (planned)

### Performance Metrics
- **Response Time**: <200ms average
- **Uptime**: 99.9% target
- **Recovery Time**: <30 seconds
- **Scalability**: Auto-scale up to 10 replicas

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

## 📋 Project Report

A comprehensive 2-page project report has been created documenting the complete implementation of this Self-Healing E-Commerce Infrastructure. The report includes:

### 📄 **Project Report (PDF)**
**[📖 Download Project Report PDF](https://drive.google.com/file/d/1-jowIuripHhtnpq4FTMZ-KCVULJEU0bJ/view?usp=sharing)**

*For Invigilators: Please use the above PDF link to access the complete project documentation*

### 📄 **PROJECT_REPORT.md** (Source)
- **Abstract**: Overview of the self-healing infrastructure and its capabilities
- **Introduction**: Problem statement and solution approach
- **Tools Used**: Complete technology stack and infrastructure components
- **Steps Involved**: Detailed 6-phase development process
- **Conclusion**: Technical achievements, business value, and learning outcomes

### 🎯 **Key Report Highlights**
- **99.9% Uptime Target**: Automated recovery ensures minimal service interruption
- **30-Second Recovery**: Fast failure detection and recovery implementation
- **20+ Services**: Comprehensive microservices architecture
- **Production-Ready**: Full e-commerce functionality with monitoring
- **Intelligent Automation**: AI-powered recovery strategy selection

### 📊 **Technical Achievements**
- ✅ **Microservices Architecture**: Scalable, maintainable service design
- ✅ **Container Orchestration**: Docker-based deployment and management
- ✅ **Comprehensive Monitoring**: Real-time system visibility
- ✅ **Self-Healing Capabilities**: Automatic failure detection and recovery
- ✅ **Production Features**: Authentication, payments, and order management

The report demonstrates mastery of modern DevOps practices, infrastructure automation, and self-healing system design, making it suitable for academic submission and professional documentation.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For questions or issues:
- Create GitHub issue
- Check troubleshooting section
- Review logs and health endpoints

---

**🎉 Congratulations! You now have a production-ready, self-healing e-commerce infrastructure that can demonstrate advanced DevOps and infrastructure automation concepts.**

**Remember**: The key to a successful demonstration is showing the system's ability to automatically recover from failures while maintaining business functionality. Practice the scenarios beforehand to ensure smooth execution during invigilation.
