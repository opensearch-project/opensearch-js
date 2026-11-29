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
 * Returns rules for a feature type, optionally filtered by registered rule attributes.
 * <br/> See Also: {@link undefined - rules.list}
 *
 * @memberOf API-Rules
 *
 * @param {object} params
 * @param {string} [params.index_pattern] - A comma-separated list of index patterns. Returns only rules whose `index_pattern` attribute matches one of the values.
 * @param {string} [params.principal.role] - A comma-separated list of roles. Returns only rules whose `principal.role` attribute matches one of the values. Available when the Security plugin is installed.
 * @param {string} [params.principal.username] - A comma-separated list of usernames. Returns only rules whose `principal.username` attribute matches one of the values. Available when the Security plugin is installed.
 * @param {string} [params.search_after] - The sort value returned by a previous request, used to retrieve the next page.
 * @param {string} params.feature_type - The registered feature type whose rules are managed.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function listFunc(params, options, callback) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.feature_type == null) return handleMissingParam('feature_type', this, callback);

  let { body, feature_type, ...querystring } = params;
  feature_type = parsePathParam(feature_type);

  const path = '/_rules/' + feature_type;
  const method = 'GET';
  body = body || '';

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

module.exports = listFunc;
