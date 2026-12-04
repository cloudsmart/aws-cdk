import * as cdk from 'aws-cdk-lib';
import { Template } from 'aws-cdk-lib/assertions';
import * as AwsTestCdk1Stack from '../lib/aws-test-cdk-1-stack';

test('My First Stack Created', () => {
    const app = new cdk.App();
    const stack = new AwsTestCdk1Stack.AwsTestCdk1Stack(app, 'AwsTestCdk1Stack');
    const template = Template.fromStack(stack);

    template.hasResourceProperties('AWS::Lambda::Function', {
        FunctionName: 'first-cdk-lambda',
        Runtime: 'nodejs22.x',
        Handler: 'index.handler',
        MemorySize: 128,
    });
});