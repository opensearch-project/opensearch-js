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
 * Updates an automatic tagging rule.
 * <br/> See Also: {@link undefined - rules.update}
 *
 * @memberOf API-Rules
 *
 * @param {object} params
 * @param {string} params.feature_type - The registered feature type whose rules are managed.
 * @param {string} params.id - The rule ID.
 * @param {object} params.body - The workload group rule fields to update.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function updateFunc(params, options, callback) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.feature_type == null) return handleMissingParam('feature_type', this, callback);
  if (params.id == null) return handleMissingParam('id', this, callback);
  if (params.body == null) return handleMissingParam('body', this, callback);

  let { body, feature_type, id, ...querystring } = params;
  feature_type = parsePathParam(feature_type);
  id = parsePathParam(id);

  const path = '/_rules/' + feature_type + '/' + id;
  const method = 'PUT';

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

module.exports = updateFunc;
