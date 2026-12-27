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
import * as Indices_GetTierStatus from '../_types/indices.get_tier_status'

export interface Indices_GetTierStatus_Request extends Global.Params {
  detailed?: boolean;
  index: Common.IndexName;
}

export interface Indices_GetTierStatus_Response extends ApiResponse {
  body: Indices_GetTierStatus_ResponseBody;
}

export type Indices_GetTierStatus_ResponseBody = {
  tiering_status: Indices_GetTierStatus.TieringStatus;
}

