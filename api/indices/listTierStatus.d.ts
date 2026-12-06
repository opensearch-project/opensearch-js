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
import * as Cat_Common from '../_types/cat._common'
import * as Global from '../_types/_global'
import * as Indices_ListTierStatus from '../_types/indices.list_tier_status'

export interface Indices_ListTierStatus_Request extends Global.Params {
  format?: Cat_Common.ResponseFormat;
  h?: string[];
  help?: boolean;
  s?: string[];
  target?: Indices_ListTierStatus.TieringTargetTierFilter;
  v?: boolean;
}

export interface Indices_ListTierStatus_Response extends ApiResponse {
  body: Indices_ListTierStatus_ResponseBody;
}

export type Indices_ListTierStatus_ResponseBody = Indices_ListTierStatus.TieringStatusRecord[]

