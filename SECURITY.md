# Security Guidelines

## Sensitive Information

This repository should NOT contain:

- AWS Account IDs
- AWS Access Keys or Secret Keys
- API Keys or tokens
- Database passwords
- Private keys or certificates
- Internal URLs or endpoints

## Setup Instructions

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Fill in your AWS account details in `.env`:
   ```
   CDK_DEFAULT_ACCOUNT=your-account-id
   CDK_DEFAULT_REGION=us-east-1
   ```

3. Ensure `.env` is in `.gitignore` (it already is)

## CDK Deployment

The CDK will automatically use your configured AWS credentials and the environment variables from your `.env` file or your current AWS CLI configuration:

```bash
npm run bootstrap
npm run deploy:lambda
npm run deploy:webapp
```

## AWS Credentials

Never commit AWS credentials. Use one of these methods:

- AWS CLI configuration (`~/.aws/credentials`)
- Environment variables (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`)
- IAM roles (for EC2, Lambda, etc.)
- AWS SSO

## Reporting Security Issues

If you discover a security vulnerability, please report it privately to the repository maintainers.
