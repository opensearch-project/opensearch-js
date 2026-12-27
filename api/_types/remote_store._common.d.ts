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

import * as Common from './_common'

export type RemoteStoreMetadataFiles = Record<string, Record<string, any>>

export type RemoteStoreMetadataIndex = {
  shards: Record<string, RemoteStoreShardMetadata[]>;
}

export type RemoteStoreMetadataResponse = Common.ShardsOperationResponseBase & {
  indices: Record<string, RemoteStoreMetadataIndex>;
}

export type RemoteStoreMovingAverage = {
  moving_avg: number;
}

export type RemoteStoreRestoreInfo = {
  indices?: string[];
  shards?: RemoteStoreRestoreShardsInfo;
  snapshot?: string;
}

export type RemoteStoreRestoreShardsInfo = {
  failed?: number;
  successful?: number;
  total?: number;
}

export type RemoteStoreSegmentDownloadStats = {
  download_size_in_bytes?: RemoteStoreTransferAverage;
  download_speed_in_bytes_per_sec?: RemoteStoreMovingAverage;
  last_sync_timestamp?: number;
  total_download_size?: RemoteStoreTransferBytes;
}

export type RemoteStoreSegmentStats = {
  download: RemoteStoreSegmentDownloadStats;
  upload: RemoteStoreSegmentUploadStats;
}

export type RemoteStoreSegmentUploadStats = {
  backpressure_rejection_count?: number;
  bytes_lag?: number;
  consecutive_failure_count?: number;
  local_refresh_timestamp_in_millis?: number;
  refresh_lag?: number;
  refresh_time_lag_in_millis?: number;
  remote_refresh_latency_in_millis?: RemoteStoreMovingAverage;
  remote_refresh_size_in_bytes?: RemoteStoreTransferAverage;
  remote_refresh_timestamp_in_millis?: number;
  total_upload_size?: RemoteStoreTransferBytes;
  total_uploads?: RemoteStoreTransferCounts;
  upload_speed_in_bytes_per_sec?: RemoteStoreMovingAverage;
}

export type RemoteStoreShardMetadata = {
  available_segment_metadata_files: RemoteStoreMetadataFiles;
  available_translog_metadata_files: RemoteStoreMetadataFiles;
  index: string;
  latest_segment_metadata_filename?: string;
  latest_translog_metadata_filename?: string;
  shard: number;
}

export type RemoteStoreShardRouting = {
  node: string;
  primary: boolean;
  state: string;
}

export type RemoteStoreShardStats = {
  routing: RemoteStoreShardRouting;
  segment: RemoteStoreSegmentStats;
  translog: RemoteStoreTranslogStats;
}

export type RemoteStoreStatsIndex = {
  shards: Record<string, RemoteStoreShardStats[]>;
}

export type RemoteStoreStatsResponse = Common.ShardsOperationResponseBase & {
  indices: Record<string, RemoteStoreStatsIndex>;
}

export type RemoteStoreSuccessfulBytes = {
  succeeded_bytes: number;
}

export type RemoteStoreSuccessfulCount = {
  succeeded: number;
}

export type RemoteStoreTransferAverage = {
  last_successful?: number;
  moving_avg?: number;
}

export type RemoteStoreTransferBytes = {
  failed_bytes: number;
  started_bytes: number;
  succeeded_bytes: number;
}

export type RemoteStoreTransferCounts = {
  failed: number;
  started: number;
  succeeded: number;
}

export type RemoteStoreTranslogDownloadStats = {
  download_size_in_bytes?: RemoteStoreMovingAverage;
  download_speed_in_bytes_per_sec?: RemoteStoreMovingAverage;
  download_time_in_millis?: RemoteStoreMovingAverage;
  last_successful_download_timestamp?: number;
  total_download_size?: RemoteStoreSuccessfulBytes;
  total_download_time_in_millis?: number;
  total_downloads?: RemoteStoreSuccessfulCount;
}

export type RemoteStoreTranslogStats = {
  download: RemoteStoreTranslogDownloadStats;
  upload: RemoteStoreTranslogUploadStats;
}

export type RemoteStoreTranslogUploadStats = {
  last_successful_upload_timestamp?: number;
  total_upload_size?: RemoteStoreTransferBytes;
  total_upload_time_in_millis?: number;
  total_uploads?: RemoteStoreTransferCounts;
  upload_size_in_bytes?: RemoteStoreMovingAverage;
  upload_speed_in_bytes_per_sec?: RemoteStoreMovingAverage;
  upload_time_in_millis?: RemoteStoreMovingAverage;
}

