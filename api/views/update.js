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
 * Updates a view.
 * <br/> See Also: {@link undefined - views.update}
 *
 * @memberOf API-Views
 *
 * @param {object} params
 * @param {string} params.view_name - The view name.
 * @param {object} params.body - The updated view definition.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function updateFunc(params, options, callback) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.view_name == null) return handleMissingParam('view_name', this, callback);
  if (params.body == null) return handleMissingParam('body', this, callback);

  let { body, view_name, ...querystring } = params;
  view_name = parsePathParam(view_name);

  const path = '/views/' + view_name;
  const method = 'PUT';

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

module.exports = updateFunc;
