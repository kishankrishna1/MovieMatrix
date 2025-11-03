# Use Python 3.9 slim image
FROM python:3.9-slim

# Set working directory
WORKDIR /app

# Copy requirements file first
COPY requirements.txt .

# Upgrade pip to latest version to fix SSL issues
RUN python -m pip install --upgrade pip

# Install Python dependencies with retry logic
RUN pip install --no-cache-dir -r requirements.txt || \
    pip install --no-cache-dir -r requirements.txt

# Copy the model directory with pickle files
COPY model/ ./model/

# Copy the rest of application code
COPY . .

# Expose Flask port
EXPOSE 5000

# Set environment variables
ENV FLASK_APP=app.py
ENV PYTHONUNBUFFERED=1

# Run the Flask application
CMD ["python", "app.py"]
