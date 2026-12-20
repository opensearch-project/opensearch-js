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

'use strict';

const { normalizeArguments, parsePathParam } = require('../utils');

/**
 * Performs a normal flush. The synced flush operation has been removed and this compatibility route is deprecated.
 * <br/> See Also: {@link undefined - indices.synced_flush}
 *
 * @memberOf API-Indices
 *
 * @param {object} [params]
 * @param {boolean} [params.allow_no_indices] - Whether to return an error when a wildcard expression or `_all` resolves only to missing or closed indexes.
 * @param {string} [params.expand_wildcards] - The types of indexes that wildcard expressions can match.
 * @param {boolean} [params.ignore_throttled] - Whether to ignore indexes that are throttled.
 * @param {boolean} [params.ignore_unavailable] - Whether to ignore missing or closed indexes.
 * @param {string} [params.index] - A comma-separated list of data streams, indexes, and aliases to flush. Supports wildcards.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function syncedFlushFunc(params, options, callback) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, index, ...querystring } = params;
  index = parsePathParam(index);

  const path = ['', index, '_flush/synced'].filter(c => c != null).join('/');
  const method = body ? 'POST' : 'GET';
  body = body || '';

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

module.exports = syncedFlushFunc;
