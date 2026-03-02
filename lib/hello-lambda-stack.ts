// Filename: hello-lambda-stack.ts
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as path from 'path';
import { Construct } from 'constructs';
import { Duration, Stack, StackProps } from 'aws-cdk-lib';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';

export class HelloLambdaStack extends Stack {
	constructor(scope: Construct, id: string, props?: StackProps) {
		super(scope, id, props);

		const lambdaFunction = new lambda.Function(this, 'lambda-function', {
			runtime: lambda.Runtime.NODEJS_20_X,
			memorySize: 1024,
			timeout: Duration.seconds(5),
			handler: 'handler.main',
			code: lambda.Code.fromAsset(path.join(__dirname, '../lambdas/')),
		});

		const api = new apigateway.RestApi(this, 'my-api', {
			restApiName: 'My API Gateway',
			description: 'This API serves the Lambda functions.',
		});

		const helloFromLambdaIntegration = new apigateway.LambdaIntegration(
			lambdaFunction,
			{}
		);

		// Create a resource /hello and GET request under it
		const helloResource = api.root.addResource('hello');
		// On this resource attach a GET method which pass reuest to our Lambda function
		helloResource.addMethod('GET', helloFromLambdaIntegration);
	}
}
