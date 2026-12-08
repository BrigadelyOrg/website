import * as migration_20261113_193709_initial from './20261113_193709_initial';
import * as migration_20261113_222758_s3_storage_fields from './20261113_222758_s3_storage_fields';
import * as migration_20261114_195321_glossary from './20261114_195321_glossary';
import * as migration_20261115_124626_article_features from './20261115_124626_article_features';
import * as migration_20261206_023112_seo_foundation from './20261206_023112_seo_foundation';
import * as migration_20261206_024820_case_studies from './20261206_024820_case_studies';
import * as migration_20261206_031712_lead_capture from './20261206_031712_lead_capture';
import * as migration_20261206_035902_money_pages from './20261206_035902_money_pages';
import * as migration_20261206_041833_linking_fields from './20261206_041833_linking_fields';
import * as migration_20261206_055756_comparison_marks from './20261206_055756_comparison_marks';
import * as migration_20261206_063317_solution_designs from './20261206_063317_solution_designs';
import * as migration_20261206_225045_switch_pages from './20261206_225045_switch_pages';
import * as migration_20261208_152114_post_keywords from './20261208_152114_post_keywords';

export const migrations = [
  {
    up: migration_20261113_193709_initial.up,
    down: migration_20261113_193709_initial.down,
    name: '20261113_193709_initial',
  },
  {
    up: migration_20261113_222758_s3_storage_fields.up,
    down: migration_20261113_222758_s3_storage_fields.down,
    name: '20261113_222758_s3_storage_fields',
  },
  {
    up: migration_20261114_195321_glossary.up,
    down: migration_20261114_195321_glossary.down,
    name: '20261114_195321_glossary',
  },
  {
    up: migration_20261115_124626_article_features.up,
    down: migration_20261115_124626_article_features.down,
    name: '20261115_124626_article_features',
  },
  {
    up: migration_20261206_023112_seo_foundation.up,
    down: migration_20261206_023112_seo_foundation.down,
    name: '20261206_023112_seo_foundation',
  },
  {
    up: migration_20261206_024820_case_studies.up,
    down: migration_20261206_024820_case_studies.down,
    name: '20261206_024820_case_studies',
  },
  {
    up: migration_20261206_031712_lead_capture.up,
    down: migration_20261206_031712_lead_capture.down,
    name: '20261206_031712_lead_capture',
  },
  {
    up: migration_20261206_035902_money_pages.up,
    down: migration_20261206_035902_money_pages.down,
    name: '20261206_035902_money_pages',
  },
  {
    up: migration_20261206_041833_linking_fields.up,
    down: migration_20261206_041833_linking_fields.down,
    name: '20261206_041833_linking_fields',
  },
  {
    up: migration_20261206_055756_comparison_marks.up,
    down: migration_20261206_055756_comparison_marks.down,
    name: '20261206_055756_comparison_marks',
  },
  {
    up: migration_20261206_063317_solution_designs.up,
    down: migration_20261206_063317_solution_designs.down,
    name: '20261206_063317_solution_designs',
  },
  {
    up: migration_20261206_225045_switch_pages.up,
    down: migration_20261206_225045_switch_pages.down,
    name: '20261206_225045_switch_pages',
  },
  {
    up: migration_20261208_152114_post_keywords.up,
    down: migration_20261208_152114_post_keywords.down,
    name: '20261208_152114_post_keywords'
  },
];
