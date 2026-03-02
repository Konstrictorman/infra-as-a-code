# AWS CDK Infrastructure Project

This project contains AWS CDK infrastructure code for deploying:
- A serverless Lambda API with API Gateway
- A static web application hosted on S3 with CloudFront CDN

## Prerequisites

- Node.js and npm installed
- AWS CLI configured with valid credentials
- AWS CDK CLI installed (`npm install -g aws-cdk`)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure your AWS account (choose one method):
   
   **Option A: Use AWS CLI default credentials**
   ```bash
   aws configure
   ```
   
   **Option B: Use environment variables**
   ```bash
   cp .env.example .env
   # Edit .env and add your AWS account ID
   ```

3. Bootstrap your AWS account for CDK (first time only):
   ```bash
   npm run bootstrap
   ```

## Deployment

### Deploy Lambda API
```bash
npm run deploy:lambda
```
This deploys a Lambda function with API Gateway. Access it via the `/hello` endpoint.

### Deploy Web Application
```bash
npm run deploy:webapp
```
This deploys static content from `resources/build/` to S3 with CloudFront distribution.

## Cleanup

Remove deployed resources:
```bash
npm run destroy:lambda
npm run destroy:webapp
```

## Useful Commands

* `npm run build`   - Compile TypeScript to JavaScript
* `npm run watch`   - Watch for changes and compile
* `npm run test`    - Run Jest unit tests
* `npx cdk diff`    - Compare deployed stack with current state
* `npx cdk synth`   - Emit synthesized CloudFormation template

## Security

⚠️ **Important**: Never commit AWS credentials, account IDs, or API keys to version control.

See [SECURITY.md](SECURITY.md) for detailed security guidelines.
