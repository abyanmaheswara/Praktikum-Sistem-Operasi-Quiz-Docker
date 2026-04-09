FROM python:3.9-slim

# Install library redis
RUN pip install redis

# Set working directory
WORKDIR /app

# Copy script Python
COPY redis_client.py .

# Jalankan script saat container start
CMD ["python", "redis_client.py"]
