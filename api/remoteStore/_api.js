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

/** @namespace API-Remote-Store */

// All operation modules are required once at module load time (not per
// instance) to avoid paying `require()` resolution cost on every Client
// construction.
const metadataFn = require('./metadata');
const restoreFn = require('./restore');
const statsFn = require('./stats');

function RemoteStoreApi(bindObj) {
  this.metadata = metadataFn.bind(bindObj);
  this.restore = restoreFn.bind(bindObj);
  this.stats = statsFn.bind(bindObj);

}

module.exports = RemoteStoreApi;
