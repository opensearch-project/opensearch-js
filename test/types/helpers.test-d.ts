/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 */

import { expectAssignable, expectNotAssignable } from 'tsd';
import { BulkHelperOptions } from '../../lib/Helpers';

type OnDocument = BulkHelperOptions<{ id: string }>['onDocument'];

// One operation per document
expectAssignable<OnDocument>(() => ({ index: { _index: 'a' } }));
expectAssignable<OnDocument>((doc) => [{ index: { _index: 'a' } }, doc]);
expectAssignable<OnDocument>((doc) => ({ delete: { _index: 'a', _id: doc.id } }));

// Several operations per document
expectAssignable<OnDocument>((doc) => [
  { update: { _index: 'a', _id: doc.id } },
  { doc_as_upsert: true },
  { delete: { _index: 'b', _id: doc.id } },
  { index: { _index: 'c' } },
  doc,
]);

// A list has to start with an action
expectNotAssignable<OnDocument>(() => []);
expectNotAssignable<OnDocument>((doc: { id: string }) => [doc, { index: { _index: 'a' } }]);
