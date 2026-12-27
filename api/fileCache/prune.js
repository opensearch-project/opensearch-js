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

const { normalizeArguments } = require('../utils');

/**
 * Prunes the remote file cache on warm nodes.
 * <br/> See Also: {@link undefined - file_cache.prune}
 *
 * @memberOf API-File-Cache
 *
 * @param {object} [params]
 * @param {string} [params.node] - A single node ID or node selector on which to prune the file cache. The `nodes` parameter takes precedence when both are provided.
 * @param {array} [params.nodes] - A comma-separated list of node IDs or node selectors on which to prune the file cache.
 * @param {string} [params.timeout] - The amount of time to wait for each targeted node to respond.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function pruneFunc(params, options, callback) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = '/_filecache/prune';
  const method = 'POST';
  body = body || '';

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

module.exports = pruneFunc;
