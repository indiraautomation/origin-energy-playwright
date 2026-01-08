# Use official Playwright image with all browsers pre-installed
FROM mcr.microsoft.com/playwright:v1.37.1-focal

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy the rest of the project
COPY . .

# Ensure downloads directory exists
RUN mkdir -p downloads

# Expose port for HTML report
EXPOSE 9323

# Default command to run tests
CMD ["npx", "playwright", "test", "--reporter=html"]
