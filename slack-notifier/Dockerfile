FROM python:3.9-slim

WORKDIR /app

COPY slack-notifier/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY slack-notifier/app.py .

EXPOSE 5003

CMD ["python", "app.py"]
