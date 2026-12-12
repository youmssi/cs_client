import * as migration_20261212_125046_initial from './20261212_125046_initial';

export const migrations = [
  {
    up: migration_20261212_125046_initial.up,
    down: migration_20261212_125046_initial.down,
    name: '20261212_125046_initial'
  },
];
