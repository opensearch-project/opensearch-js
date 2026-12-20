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


export type PruneFileCacheFailure = {
  caused_by: undefined | string;
  node_id: string;
  reason: string;
}

export type PruneFileCacheNode = {
  cache_capacity: number;
  host: string;
  ip: string;
  name: string;
  pruned_bytes: number;
  transport_address: string;
}

export type PruneFileCacheResponse = {
  acknowledged: boolean;
  failures?: PruneFileCacheFailure[];
  nodes: Record<string, PruneFileCacheNode>;
  summary: PruneFileCacheSummary;
  total_pruned_bytes: number;
}

export type PruneFileCacheSummary = {
  failed_nodes: number;
  successful_nodes: number;
  total_cache_capacity: number;
  total_nodes_targeted: number;
}

