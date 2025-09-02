FROM python:3.9-slim

# Install curl for health checks
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY services/product/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY services/product/ .

EXPOSE 5005

CMD ["python", "app.py"]
