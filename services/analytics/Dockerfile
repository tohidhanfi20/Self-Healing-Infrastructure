FROM python:3.9-slim

# Install curl for health checks
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY services/analytics/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY services/analytics/ .

EXPOSE 5008

CMD ["python", "app.py"]
