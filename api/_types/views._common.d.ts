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


export type CreateViewRequest = {
  description?: string;
  name: string;
  targets: ViewTarget[];
}

export type GetViewResponse = {
  view: View;
}

export type ListViewsResponse = {
  views: string[];
}

export type UpdateViewRequest = {
  description?: string;
  targets: ViewTarget[];
}

export type View = {
  createdAt: number;
  description: string;
  modifiedAt: number;
  name: string;
  targets: ViewTarget[];
}

export type ViewTarget = {
  indexPattern: string;
}

