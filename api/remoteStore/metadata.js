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
 * Returns remote segment and translog metadata for an index or shard.
 * <br/> See Also: {@link undefined - remote_store.metadata}
 *
 * @memberOf API-Remote-Store
 *
 * @param {object} params
 * @param {string} params.index - The index for which to return remote store metadata.
 * @param {string} [params.shard_id] - The shard ID for which to return remote store metadata.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function metadataFunc(params, options, callback) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.index == null) return handleMissingParam('index', this, callback);

  let { body, index, shard_id, ...querystring } = params;
  index = parsePathParam(index);
  shard_id = parsePathParam(shard_id);

  const path = ['/_remotestore/metadata', index, shard_id].filter(c => c != null).join('/');
  const method = 'GET';
  body = body || '';

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

module.exports = metadataFunc;
