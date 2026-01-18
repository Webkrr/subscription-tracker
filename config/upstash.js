import {Client as WorkflowClient} from '@upstash/qstash';

import {QSTASH_TOKEN, QSTASH_URL} from './env.js';

export const WorkflowClient = new WorkflowClient({
    baseurl: QSTASH_URL,
    token: QSTASH_TOKEN
});

