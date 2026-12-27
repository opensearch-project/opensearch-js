/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 */

/*
 * This file was generated from the OpenSearch API Spec. Do NOT edit it
 * manually. If you want to make changes, either update the spec or
 * modify the API generator.
 */


export type CreateRuleRequest = {
  description: string;
  index_pattern?: string[];
  principal?: RulePrincipal;
  workload_group: string;
}

export type GetRulesResponse = {
  rules: Rule[];
  search_after?: string[];
}

export type Rule = {
  description: string;
  id: string;
  index_pattern?: string[];
  principal?: RulePrincipal;
  updated_at: string;
  workload_group: string;
}

export type RulePrincipal = {
  role?: string[];
  username?: string[];
}

export type UpdateRuleRequest = {
  description?: string;
  index_pattern?: string[];
  principal?: RulePrincipal;
  workload_group?: string;
}

