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
 * Drains nodes matching the supplied attributes or finishes a deployment. Finishing a missing deployment succeeds.
 * <br/> See Also: {@link undefined - cluster.transition_deployment}
 *
 * @memberOf API-Cluster
 *
 * @param {object} params
 * @param {string} params.action - The deployment action.
 * @param {string} params.deployment_id - The deployment ID. For `drain`, it must not start with an underscore or contain whitespace.
 * @param {object} [params.body] - Required for `drain`. Omit the body for `finish`.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function transitionDeploymentFunc(params, options, callback) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.action == null) return handleMissingParam('action', this, callback);
  if (params.deployment_id == null) return handleMissingParam('deployment_id', this, callback);

  let { body, action, deployment_id, ...querystring } = params;
  action = parsePathParam(action);
  deployment_id = parsePathParam(deployment_id);

  const path = '/_cluster/deployment/' + deployment_id + '/' + action;
  const method = 'POST';
  body = body || '';

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

module.exports = transitionDeploymentFunc;
