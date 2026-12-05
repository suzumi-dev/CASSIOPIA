FROM python:3.12-slim
WORKDIR /app

COPY bloom-backend/requirements.txt bloom-backend/requirements.txt
COPY ai/requirments.txt ai/requirments.txt
RUN pip install --no-cache-dir -r bloom-backend/requirements.txt -r ai/requirments.txt

COPY . .
WORKDIR /app/bloom-backend
ENV PYTHONPATH=/app

CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
