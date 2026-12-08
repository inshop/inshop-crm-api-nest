import { readParitySettings } from '../../harness/settings.ts';
import { startMailStub } from './server.ts';

const stub = await startMailStub(readParitySettings());

function stop(): void {
  void stub.close().then(() => {
    process.exit(0);
  });
}

process.on('SIGTERM', stop);
process.on('SIGINT', stop);
