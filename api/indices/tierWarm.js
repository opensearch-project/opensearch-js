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

const { normalizeArguments, parsePathParam, handleMissingParam } = require('../utils');

/**
 * Moves an index from the hot tier to the warm tier.
This is an experimental API. It requires the `opensearch.experimental.feature.tiered_remote_index.enabled` feature flag in versions 2.16 to 2.19, and the `opensearch.experimental.feature.writable_warm_index.enabled` feature flag in version 3.0 and later.
In versions 2.16 to 3.0, the request only validates the indexes: it responds when no index matches or every index is rejected, and doesn't respond if it accepts an index.
Not available in versions 3.1 to 3.6.
Starting with version 3.7, the request accepts exactly one index.
 * <br/> See Also: {@link undefined - indices.tier_warm}
 *
 * @memberOf API-Indices
 *
 * @param {object} params
 * @param {boolean} [params.allow_no_indices=false] - If `false`, the request returns an error if any wildcard expression, index alias, or `_all` value targets only missing or closed indexes. This behavior applies even if the request targets other open indexes.
 * @param {string} [params.cluster_manager_timeout] - Operation timeout for connection to cluster-manager node.
 * @param {string} [params.expand_wildcards] - Type of index that wildcard patterns can match. Supports comma-separated values, such as `open,hidden`.
 * @param {boolean} [params.ignore_throttled] - If `true`, concrete, expanded or aliased indexes are ignored when frozen.
 * @param {boolean} [params.ignore_unavailable=false] - If `false`, the request returns an error if it targets a missing or closed index.
 * @param {string} [params.timeout] - Accepted for compatibility but has no effect. Use `cluster_manager_timeout` to limit how long the request waits for the cluster state update.
 * @param {boolean} [params.wait_for_completion=false] - Accepted but has no effect, because these versions only validate the request.
 * @param {string} params.index - A comma-separated list or wildcard expression of index names to move to the warm tier. Starting with version 3.7, exactly one index name is accepted.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function tierWarmFunc(params, options, callback) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.index == null) return handleMissingParam('index', this, callback);

  let { body, index, ...querystring } = params;
  index = parsePathParam(index);

  const path = '/' + index + '/_tier/warm';
  const method = 'POST';
  body = body || '';

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

module.exports = tierWarmFunc;
