import { Stack } from 'aws-cdk-lib';
import type { StackProps } from 'aws-cdk-lib';
import { FeaturePlan, UserPool, OAuthScope } from 'aws-cdk-lib/aws-cognito';
import { Construct } from 'constructs';

export class AuthStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    const userPool = new UserPool(this, 'UserPool', {
      featurePlan: FeaturePlan.LITE,
      signInAliases: { email: true },
      selfSignUpEnabled: false,
    });

    userPool.addDomain('Domain', {
      cognitoDomain: {
        domainPrefix: 'template-app-auth',
      },
    });

    userPool.addClient('WebClient', {
      userPoolClientName: 'web-client',
      generateSecret: false,

      oAuth: {
        flows: {
          authorizationCodeGrant: true,
        },
        scopes: [OAuthScope.OPENID, OAuthScope.EMAIL, OAuthScope.PROFILE],
        callbackUrls: ['http://localhost:5173/callback'],
      },
    });
  }
}
