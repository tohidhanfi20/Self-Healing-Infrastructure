FROM python:3.9-slim

# Install curl for health checks
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY services/cart/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY services/cart/ .

EXPOSE 5006

CMD ["python", "app.py"]
