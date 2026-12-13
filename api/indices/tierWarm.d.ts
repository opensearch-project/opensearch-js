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

import { ApiResponse } from '../../lib/Transport'
import * as Common from '../_types/_common'
import * as Global from '../_types/_global'
import * as Indices_TierWarm from '../_types/indices.tier_warm'

export interface Indices_TierWarm_Request extends Global.Params {
  allow_no_indices?: boolean;
  cluster_manager_timeout?: Common.Duration;
  expand_wildcards?: Common.ExpandWildcards;
  ignore_throttled?: boolean;
  ignore_unavailable?: boolean;
  index: Common.Indices;
  timeout?: Common.Duration;
  wait_for_completion?: boolean;
}

export interface Indices_TierWarm_Response extends ApiResponse {
  body: Indices_TierWarm_ResponseBody;
}

export type Indices_TierWarm_ResponseBody = Indices_TierWarm.TieringIndicesResponse

