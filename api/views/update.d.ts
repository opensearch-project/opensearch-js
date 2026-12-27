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
import * as Global from '../_types/_global'
import * as Views_Common from '../_types/views._common'

export interface Views_Update_Request extends Global.Params {
  body: Views_Common.UpdateViewRequest;
  view_name: string;
}

export interface Views_Update_Response extends ApiResponse {
  body: Views_Update_ResponseBody;
}

export type Views_Update_ResponseBody = Views_Common.GetViewResponse

