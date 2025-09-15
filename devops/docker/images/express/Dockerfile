# Use the official Node.js 20 image
FROM node:22


ARG BACKEND_PORT=$BACKEND_PORT

# Enable Corepack and install the correct Yarn version (4.9.1)
RUN corepack enable && corepack prepare yarn@4.9.1 --activate

# Install PM2 globally
RUN npm install -g pm2

# Set the working directory in the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json
# COPY package*.json ./

# Install app dependencies
ENV NPM_CONFIG_LOGLEVEL warn

# Expose the port on which your app runs
# EXPOSE ${BACKEND_PORT}

# Start the Node.js app with PM2 when the container starts
# CMD ["npm", "run", "pm2-prod"]









