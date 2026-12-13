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


export type PruneBlockCacheFailure = {
  node_id: string;
  reason: string;
}

export type PruneBlockCacheNode = {
  cleared: boolean;
  host: string;
  ip: string;
  name: string;
  transport_address: string;
}

export type PruneBlockCacheResponse = {
  acknowledged: boolean;
  failures?: PruneBlockCacheFailure[];
  nodes: Record<string, PruneBlockCacheNode>;
  summary: PruneBlockCacheSummary;
}

export type PruneBlockCacheSummary = {
  failed_nodes: number;
  successful_nodes: number;
  total_nodes_targeted: number;
}

