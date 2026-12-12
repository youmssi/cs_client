import { defineCloudflareConfig } from '@opennextjs/cloudflare/config';

// No incremental cache yet: pages render on request. An R2 cache comes with ISR.
export default defineCloudflareConfig({});
