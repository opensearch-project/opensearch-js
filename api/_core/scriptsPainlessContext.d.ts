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
import * as Core_ScriptsPainlessContext from '../_types/_core.scripts_painless_context'
import * as Global from '../_types/_global'

export interface ScriptsPainlessContext_Request extends Global.Params {
  context?: string;
}

export interface ScriptsPainlessContext_Response extends ApiResponse {
  body: ScriptsPainlessContext_ResponseBody;
}

export type ScriptsPainlessContext_ResponseBody = Core_ScriptsPainlessContext.PainlessContextResponse

