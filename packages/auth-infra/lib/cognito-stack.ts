import { Stack } from 'aws-cdk-lib';
import type { StackProps } from 'aws-cdk-lib';
import { FeaturePlan, UserPool } from 'aws-cdk-lib/aws-cognito';
import { Construct } from 'constructs';

export class AuthStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    new UserPool(this, 'UserPool', {
      featurePlan: FeaturePlan.LITE,
      signInAliases: { email: true },
      selfSignUpEnabled: false,
    });
  }
}
