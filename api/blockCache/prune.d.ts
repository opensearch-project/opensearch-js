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
import * as BlockCache_Prune from '../_types/block_cache.prune'
import * as Common from '../_types/_common'
import * as Global from '../_types/_global'

export interface BlockCache_Prune_Request extends Global.Params {
  nodes?: string[];
  timeout?: Common.Duration;
}

export interface BlockCache_Prune_Response extends ApiResponse {
  body: BlockCache_Prune_ResponseBody;
}

export type BlockCache_Prune_ResponseBody = BlockCache_Prune.PruneBlockCacheResponse

