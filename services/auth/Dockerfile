FROM python:3.9-slim

# Install curl for health checks
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy requirements first for better caching
COPY services/auth/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the entire auth service directory
COPY services/auth/ /app/

EXPOSE 5004

CMD ["python", "app.py"]
