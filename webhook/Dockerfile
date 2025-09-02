FROM python:3.9-slim

# Install system dependencies
RUN apt-get update && apt-get install -y \
    curl \
    ansible \
    docker.io \
    && rm -rf /var/lib/apt/lists/*

# Install Ansible Docker collection
RUN ansible-galaxy collection install community.docker

# Set working directory
WORKDIR /app

# Copy requirements and install Python dependencies
COPY webhook/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the webhook application
COPY webhook/ .

# Create ansible directory and copy playbooks
RUN mkdir -p /ansible
COPY ansible/ /ansible/

# Set permissions
RUN chmod +x /app/app.py

# Expose port
EXPOSE 5001

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD curl -f http://localhost:5001/health || exit 1

# Run the application
CMD ["python", "app.py"]


