import * as migration_20261212_150250_initial from './20261212_150250_initial';

export const migrations = [
  {
    up: migration_20261212_150250_initial.up,
    down: migration_20261212_150250_initial.down,
    name: '20261212_150250_initial'
  },
];
