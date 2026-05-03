import * as cdk from 'aws-cdk-lib';
import { r3whAiGovernanceStack } from '../lib/r3wh-stack';

const app = new cdk.App();

new r3whAiGovernanceStack(app, 'r3whAiGovernanceStack', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION || 'ap-southeast-2',
  },
  description: 'r3wh AI Governance Framework - Answer 4 Questions in 30 Seconds',
  tags: {
    Framework: 'r3wh',
    Purpose: 'AI-Governance',
    Compliance: 'APRA-Aligned',
  },
});
