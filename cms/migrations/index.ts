import * as migration_20261212_150250_initial from './20261212_150250_initial';
import * as migration_20261212_170535_cs_9_usd_facebook from './20261212_170535_cs_9_usd_facebook';
import * as migration_20261212_173813_cs_10_localized_compliance_tags from './20261212_173813_cs_10_localized_compliance_tags';

export const migrations = [
  {
    up: migration_20261212_150250_initial.up,
    down: migration_20261212_150250_initial.down,
    name: '20261212_150250_initial',
  },
  {
    up: migration_20261212_170535_cs_9_usd_facebook.up,
    down: migration_20261212_170535_cs_9_usd_facebook.down,
    name: '20261212_170535_cs_9_usd_facebook',
  },
  {
    up: migration_20261212_173813_cs_10_localized_compliance_tags.up,
    down: migration_20261212_173813_cs_10_localized_compliance_tags.down,
    name: '20261212_173813_cs_10_localized_compliance_tags'
  },
];
