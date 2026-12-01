import { App } from 'aws-cdk-lib';

import { AuthStack } from '../lib/cognito-stack';

const app = new App();

new AuthStack(app, 'AuthStack');
