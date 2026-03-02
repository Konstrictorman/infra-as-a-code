#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { DeployWebAppStack } from '../lib/deploy-web-app-stack';
import { HelloLambdaStack } from '../lib/hello-lambda-stack';

const env = {
	account: process.env.CDK_DEFAULT_ACCOUNT,
	region: process.env.CDK_DEFAULT_REGION || 'us-east-1',
};

const app = new cdk.App();

new HelloLambdaStack(app, 'HelloLambdaStack', {
	env: env,
});

new DeployWebAppStack(app, 'DeployWebAppStack', {
	env: env,
});
