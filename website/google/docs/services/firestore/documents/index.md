--- 
title: documents
hide_title: false
hide_table_of_contents: false
keywords:
  - documents
  - firestore
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the documents resource in the google firestore service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>documents</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="documents" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.firestore.documents" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' },
        { label: 'get', value: 'get' },
        { label: 'list_documents', value: 'list_documents' },
        { label: 'listen', value: 'listen' }
    ]}
>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The resource name of the document, for example `projects/&#123;project_id&#125;/databases/&#123;database_id&#125;/documents/&#123;document_path&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the document was created. This value increases monotonically when a document is deleted then recreated. It can also be compared to values from other documents and the `read_time` of a query.</td>
</tr>
<tr>
    <td><CopyableCode code="fields" /></td>
    <td><code>object</code></td>
    <td>The document's fields. The map keys represent field names. Field names matching the regular expression `__.*__` are reserved. Reserved field names are forbidden except in certain documented contexts. The field names, represented as UTF-8, must not exceed 1,500 bytes and cannot be empty. Field paths may be used in other contexts to refer to structured fields defined here. For `map_value`, the field path is represented by a dot-delimited (`.`) string of segments. Each segment is either a simple field name (defined below) or a quoted field name. For example, the structured field `"foo" : &#123; map_value: &#123; "x&y" : &#123; string_value: "hello" &#125;&#125;&#125;` would be represented by the field path `` foo.`x&y` ``. A simple field name contains only characters `a` to `z`, `A` to `Z`, `0` to `9`, or `_`, and must not start with `0` to `9`. For example, `foo_bar_17`. A quoted field name starts and ends with `` ` `` and may contain any character. Some characters, including `` ` ``, must be escaped using a `\`. For example, `` `x&y` `` represents `x&y` and `` `bak\`tik` `` represents `` bak`tik ``.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the document was last changed. This value is initially set to the `create_time` then increases monotonically with each change to the document. It can also be compared to values from other documents and the `read_time` of a query.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The resource name of the document, for example `projects/&#123;project_id&#125;/databases/&#123;database_id&#125;/documents/&#123;document_path&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the document was created. This value increases monotonically when a document is deleted then recreated. It can also be compared to values from other documents and the `read_time` of a query.</td>
</tr>
<tr>
    <td><CopyableCode code="fields" /></td>
    <td><code>object</code></td>
    <td>The document's fields. The map keys represent field names. Field names matching the regular expression `__.*__` are reserved. Reserved field names are forbidden except in certain documented contexts. The field names, represented as UTF-8, must not exceed 1,500 bytes and cannot be empty. Field paths may be used in other contexts to refer to structured fields defined here. For `map_value`, the field path is represented by a dot-delimited (`.`) string of segments. Each segment is either a simple field name (defined below) or a quoted field name. For example, the structured field `"foo" : &#123; map_value: &#123; "x&y" : &#123; string_value: "hello" &#125;&#125;&#125;` would be represented by the field path `` foo.`x&y` ``. A simple field name contains only characters `a` to `z`, `A` to `Z`, `0` to `9`, or `_`, and must not start with `0` to `9`. For example, `foo_bar_17`. A quoted field name starts and ends with `` ` `` and may contain any character. Some characters, including `` ` ``, must be escaped using a `\`. For example, `` `x&y` `` represents `x&y` and `` `bak\`tik` `` represents `` bak`tik ``.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the document was last changed. This value is initially set to the `create_time` then increases monotonically with each change to the document. It can also be compared to values from other documents and the `read_time` of a query.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list_documents">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The resource name of the document, for example `projects/&#123;project_id&#125;/databases/&#123;database_id&#125;/documents/&#123;document_path&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the document was created. This value increases monotonically when a document is deleted then recreated. It can also be compared to values from other documents and the `read_time` of a query.</td>
</tr>
<tr>
    <td><CopyableCode code="fields" /></td>
    <td><code>object</code></td>
    <td>The document's fields. The map keys represent field names. Field names matching the regular expression `__.*__` are reserved. Reserved field names are forbidden except in certain documented contexts. The field names, represented as UTF-8, must not exceed 1,500 bytes and cannot be empty. Field paths may be used in other contexts to refer to structured fields defined here. For `map_value`, the field path is represented by a dot-delimited (`.`) string of segments. Each segment is either a simple field name (defined below) or a quoted field name. For example, the structured field `"foo" : &#123; map_value: &#123; "x&y" : &#123; string_value: "hello" &#125;&#125;&#125;` would be represented by the field path `` foo.`x&y` ``. A simple field name contains only characters `a` to `z`, `A` to `Z`, `0` to `9`, or `_`, and must not start with `0` to `9`. For example, `foo_bar_17`. A quoted field name starts and ends with `` ` `` and may contain any character. Some characters, including `` ` ``, must be escaped using a `\`. For example, `` `x&y` `` represents `x&y` and `` `bak\`tik` `` represents `` bak`tik ``.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the document was last changed. This value is initially set to the `create_time` then increases monotonically with each change to the document. It can also be compared to values from other documents and the `read_time` of a query.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="listen">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="documentChange" /></td>
    <td><code>object</code></td>
    <td>A Document has changed. (id: DocumentChange)</td>
</tr>
<tr>
    <td><CopyableCode code="documentDelete" /></td>
    <td><code>object</code></td>
    <td>A Document has been deleted. (id: DocumentDelete)</td>
</tr>
<tr>
    <td><CopyableCode code="documentRemove" /></td>
    <td><code>object</code></td>
    <td>A Document has been removed from a target (because it is no longer relevant to that target). (id: DocumentRemove)</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>object</code></td>
    <td>A filter to apply to the set of documents previously returned for the given target. Returned when documents may have been removed from the given target, but the exact documents are unknown. (id: ExistenceFilter)</td>
</tr>
<tr>
    <td><CopyableCode code="targetChange" /></td>
    <td><code>object</code></td>
    <td>Targets have changed. (id: TargetChange)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-documents_id"><code>documents_id</code></a>, <a href="#parameter-documents_id_1"><code>documents_id_1</code></a>, <a href="#parameter-collection_id"><code>collection_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-mask.field_paths"><code>mask.field_paths</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-read_time"><code>read_time</code></a>, <a href="#parameter-recursive"><code>recursive</code></a>, <a href="#parameter-request_options.request_tags"><code>request_options.request_tags</code></a>, <a href="#parameter-show_missing"><code>show_missing</code></a>, <a href="#parameter-transaction"><code>transaction</code></a></td>
    <td>Lists documents.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-documents_id"><code>documents_id</code></a>, <a href="#parameter-documents_id_1"><code>documents_id_1</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-mask.field_paths"><code>mask.field_paths</code></a>, <a href="#parameter-read_time"><code>read_time</code></a>, <a href="#parameter-request_options.request_tags"><code>request_options.request_tags</code></a>, <a href="#parameter-transaction"><code>transaction</code></a></td>
    <td>Gets a single document.</td>
</tr>
<tr>
    <td><a href="#list_documents"><CopyableCode code="list_documents" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-collection_id"><code>collection_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-mask.field_paths"><code>mask.field_paths</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-read_time"><code>read_time</code></a>, <a href="#parameter-recursive"><code>recursive</code></a>, <a href="#parameter-request_options.request_tags"><code>request_options.request_tags</code></a>, <a href="#parameter-show_missing"><code>show_missing</code></a>, <a href="#parameter-transaction"><code>transaction</code></a></td>
    <td>Lists documents.</td>
</tr>
<tr>
    <td><a href="#listen"><CopyableCode code="listen" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Listens to changes. This method is only available via gRPC or WebChannel (not REST).</td>
</tr>
<tr>
    <td><a href="#create_document"><CopyableCode code="create_document" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-documents_id"><code>documents_id</code></a>, <a href="#parameter-collection_id"><code>collection_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-document_id"><code>document_id</code></a>, <a href="#parameter-mask.field_paths"><code>mask.field_paths</code></a>, <a href="#parameter-request_options.request_tags"><code>request_options.request_tags</code></a></td>
    <td>Creates a new document.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-documents_id"><code>documents_id</code></a>, <a href="#parameter-documents_id_1"><code>documents_id_1</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-current_document.exists"><code>current_document.exists</code></a>, <a href="#parameter-current_document.update_time"><code>current_document.update_time</code></a>, <a href="#parameter-mask.field_paths"><code>mask.field_paths</code></a>, <a href="#parameter-request_options.request_tags"><code>request_options.request_tags</code></a>, <a href="#parameter-update_mask.field_paths"><code>update_mask.field_paths</code></a></td>
    <td>Updates or inserts a document.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-documents_id"><code>documents_id</code></a>, <a href="#parameter-documents_id_1"><code>documents_id_1</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-current_document.exists"><code>current_document.exists</code></a>, <a href="#parameter-current_document.update_time"><code>current_document.update_time</code></a>, <a href="#parameter-request_options.request_tags"><code>request_options.request_tags</code></a></td>
    <td>Deletes a document.</td>
</tr>
<tr>
    <td><a href="#batch_get"><CopyableCode code="batch_get" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-databasesId"><code>databasesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets multiple documents. Documents returned by this method are not guaranteed to be returned in the same order that they were requested.</td>
</tr>
<tr>
    <td><a href="#batch_write"><CopyableCode code="batch_write" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-databasesId"><code>databasesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Applies a batch of write operations. The BatchWrite method does not apply the write operations atomically and can apply them out of order. Method does not allow more than one write per document. Each write succeeds or fails independently. See the BatchWriteResponse for the success status of each write. If you require an atomically applied set of writes, use Commit instead.</td>
</tr>
<tr>
    <td><a href="#begin_transaction"><CopyableCode code="begin_transaction" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-databasesId"><code>databasesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Starts a new transaction.</td>
</tr>
<tr>
    <td><a href="#commit"><CopyableCode code="commit" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-databasesId"><code>databasesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Commits a transaction, while optionally updating documents.</td>
</tr>
<tr>
    <td><a href="#execute_pipeline"><CopyableCode code="execute_pipeline" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-databasesId"><code>databasesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Executes a pipeline query.</td>
</tr>
<tr>
    <td><a href="#partition_query"><CopyableCode code="partition_query" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-databasesId"><code>databasesId</code></a>, <a href="#parameter-documentsId"><code>documentsId</code></a>, <a href="#parameter-documentsId1"><code>documentsId1</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Partitions a query by returning partition cursors that can be used to run the query in parallel. The returned partition cursors are split points that can be used by RunQuery as starting/end points for the query results.</td>
</tr>
<tr>
    <td><a href="#rollback"><CopyableCode code="rollback" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-databasesId"><code>databasesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Rolls back a transaction.</td>
</tr>
<tr>
    <td><a href="#run_aggregation_query"><CopyableCode code="run_aggregation_query" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-databasesId"><code>databasesId</code></a>, <a href="#parameter-documentsId"><code>documentsId</code></a>, <a href="#parameter-documentsId1"><code>documentsId1</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Runs an aggregation query. Rather than producing Document results like Firestore.RunQuery, this API allows running an aggregation to produce a series of AggregationResult server-side. High-Level Example: ``` -- Return the number of documents in table given a filter. SELECT COUNT(*) FROM ( SELECT * FROM k where a = true ); ```</td>
</tr>
<tr>
    <td><a href="#run_query"><CopyableCode code="run_query" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-databasesId"><code>databasesId</code></a>, <a href="#parameter-documentsId"><code>documentsId</code></a>, <a href="#parameter-documentsId1"><code>documentsId1</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Runs a query.</td>
</tr>
<tr>
    <td><a href="#write"><CopyableCode code="write" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-databasesId"><code>databasesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Streams batches of document updates and deletes, in order. This method is only available via gRPC or WebChannel (not REST).</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-collection_id">
    <td><CopyableCode code="collection_id" /></td>
    <td><code>string</code></td>
    <td> (wire: collectionId)</td>
</tr>
<tr id="parameter-databasesId">
    <td><CopyableCode code="databasesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-databases_id">
    <td><CopyableCode code="databases_id" /></td>
    <td><code>string</code></td>
    <td> (wire: databasesId)</td>
</tr>
<tr id="parameter-documentsId">
    <td><CopyableCode code="documentsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-documentsId1">
    <td><CopyableCode code="documentsId1" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-documents_id">
    <td><CopyableCode code="documents_id" /></td>
    <td><code>string</code></td>
    <td> (wire: documentsId)</td>
</tr>
<tr id="parameter-documents_id_1">
    <td><CopyableCode code="documents_id_1" /></td>
    <td><code>string</code></td>
    <td> (wire: documentsId1)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-current_document.exists">
    <td><CopyableCode code="current_document.exists" /></td>
    <td><code>boolean</code></td>
    <td> (wire: currentDocument.exists)</td>
</tr>
<tr id="parameter-current_document.update_time">
    <td><CopyableCode code="current_document.update_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: currentDocument.updateTime)</td>
</tr>
<tr id="parameter-document_id">
    <td><CopyableCode code="document_id" /></td>
    <td><code>string</code></td>
    <td> (wire: documentId)</td>
</tr>
<tr id="parameter-mask.field_paths">
    <td><CopyableCode code="mask.field_paths" /></td>
    <td><code>string</code></td>
    <td> (wire: mask.fieldPaths)</td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-read_time">
    <td><CopyableCode code="read_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: readTime)</td>
</tr>
<tr id="parameter-recursive">
    <td><CopyableCode code="recursive" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-request_options.request_tags">
    <td><CopyableCode code="request_options.request_tags" /></td>
    <td><code>string</code></td>
    <td> (wire: requestOptions.requestTags)</td>
</tr>
<tr id="parameter-show_missing">
    <td><CopyableCode code="show_missing" /></td>
    <td><code>boolean</code></td>
    <td> (wire: showMissing)</td>
</tr>
<tr id="parameter-transaction">
    <td><CopyableCode code="transaction" /></td>
    <td><code>string (byte)</code></td>
    <td></td>
</tr>
<tr id="parameter-update_mask.field_paths">
    <td><CopyableCode code="update_mask.field_paths" /></td>
    <td><code>string</code></td>
    <td> (wire: updateMask.fieldPaths)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' },
        { label: 'get', value: 'get' },
        { label: 'list_documents', value: 'list_documents' },
        { label: 'listen', value: 'listen' }
    ]}
>
<TabItem value="list">

Lists documents.

```sql
SELECT
name,
createTime,
fields,
updateTime
FROM google.firestore.documents
WHERE databases_id = '{{ databases_id }}' -- required
AND documents_id = '{{ documents_id }}' -- required
AND documents_id_1 = '{{ documents_id_1 }}' -- required
AND collection_id = '{{ collection_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND mask.field_paths = '{{ mask.field_paths }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND read_time = '{{ read_time }}'
AND recursive = '{{ recursive }}'
AND request_options.request_tags = '{{ request_options.request_tags }}'
AND show_missing = '{{ show_missing }}'
AND transaction = '{{ transaction }}'
;
```
</TabItem>
<TabItem value="get">

Gets a single document.

```sql
SELECT
name,
createTime,
fields,
updateTime
FROM google.firestore.documents
WHERE databases_id = '{{ databases_id }}' -- required
AND documents_id = '{{ documents_id }}' -- required
AND documents_id_1 = '{{ documents_id_1 }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND mask.field_paths = '{{ mask.field_paths }}'
AND read_time = '{{ read_time }}'
AND request_options.request_tags = '{{ request_options.request_tags }}'
AND transaction = '{{ transaction }}'
;
```
</TabItem>
<TabItem value="list_documents">

Lists documents.

```sql
SELECT
name,
createTime,
fields,
updateTime
FROM google.firestore.documents
WHERE databases_id = '{{ databases_id }}' -- required
AND collection_id = '{{ collection_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND mask.field_paths = '{{ mask.field_paths }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND read_time = '{{ read_time }}'
AND recursive = '{{ recursive }}'
AND request_options.request_tags = '{{ request_options.request_tags }}'
AND show_missing = '{{ show_missing }}'
AND transaction = '{{ transaction }}'
;
```
</TabItem>
<TabItem value="listen">

Listens to changes. This method is only available via gRPC or WebChannel (not REST).

```sql
SELECT
documentChange,
documentDelete,
documentRemove,
filter,
targetChange
FROM google.firestore.documents
WHERE databases_id = '{{ databases_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create_document"
    values={[
        { label: 'create_document', value: 'create_document' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create_document">

Creates a new document.

```sql
INSERT INTO google.firestore.documents (
data__createTime,
data__fields,
data__name,
data__updateTime,
databases_id,
documents_id,
collection_id,
projectsId,
document_id,
mask.field_paths,
request_options.request_tags
)
SELECT 
'{{ createTime }}',
'{{ fields }}',
'{{ name }}',
'{{ updateTime }}',
'{{ databases_id }}',
'{{ documents_id }}',
'{{ collection_id }}',
'{{ projectsId }}',
'{{ document_id }}',
'{{ mask.field_paths }}',
'{{ request_options.request_tags }}'
RETURNING
name,
createTime,
fields,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: documents
  props:
    - name: databases_id
      value: "{{ databases_id }}"
      description: Required parameter for the documents resource.
    - name: documents_id
      value: "{{ documents_id }}"
      description: Required parameter for the documents resource.
    - name: collection_id
      value: "{{ collection_id }}"
      description: Required parameter for the documents resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the documents resource.
    - name: createTime
      value: "{{ createTime }}"
      description: |
        Output only. The time at which the document was created. This value increases monotonically when a document is deleted then recreated. It can also be compared to values from other documents and the \`read_time\` of a query.
    - name: fields
      value: "{{ fields }}"
      description: |
        The document's fields. The map keys represent field names. Field names matching the regular expression \`__.*__\` are reserved. Reserved field names are forbidden except in certain documented contexts. The field names, represented as UTF-8, must not exceed 1,500 bytes and cannot be empty. Field paths may be used in other contexts to refer to structured fields defined here. For \`map_value\`, the field path is represented by a dot-delimited (\`.\`) string of segments. Each segment is either a simple field name (defined below) or a quoted field name. For example, the structured field \`"foo" : { map_value: { "x&y" : { string_value: "hello" }}}\` would be represented by the field path \`\` foo.\`x&y\` \`\`. A simple field name contains only characters \`a\` to \`z\`, \`A\` to \`Z\`, \`0\` to \`9\`, or \`_\`, and must not start with \`0\` to \`9\`. For example, \`foo_bar_17\`. A quoted field name starts and ends with \`\` \` \`\` and may contain any character. Some characters, including \`\` \` \`\`, must be escaped using a \`\\\`. For example, \`\` \`x&y\` \`\` represents \`x&y\` and \`\` \`bak\\\`tik\` \`\` represents \`\` bak\`tik \`\`.
    - name: name
      value: "{{ name }}"
      description: |
        The resource name of the document, for example \`projects/{project_id}/databases/{database_id}/documents/{document_path}\`.
    - name: updateTime
      value: "{{ updateTime }}"
      description: |
        Output only. The time at which the document was last changed. This value is initially set to the \`create_time\` then increases monotonically with each change to the document. It can also be compared to values from other documents and the \`read_time\` of a query.
    - name: document_id
      value: "{{ document_id }}"
    - name: mask.field_paths
      value: "{{ mask.field_paths }}"
    - name: request_options.request_tags
      value: "{{ request_options.request_tags }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates or inserts a document.

```sql
UPDATE google.firestore.documents
SET 
data__createTime = '{{ createTime }}',
data__fields = '{{ fields }}',
data__name = '{{ name }}',
data__updateTime = '{{ updateTime }}'
WHERE 
databases_id = '{{ databases_id }}' --required
AND documents_id = '{{ documents_id }}' --required
AND documents_id_1 = '{{ documents_id_1 }}' --required
AND projectsId = '{{ projectsId }}' --required
AND current_document.exists = {{ current_document.exists}}
AND current_document.update_time = '{{ current_document.update_time}}'
AND mask.field_paths = '{{ mask.field_paths}}'
AND request_options.request_tags = '{{ request_options.request_tags}}'
AND update_mask.field_paths = '{{ update_mask.field_paths}}'
RETURNING
name,
createTime,
fields,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a document.

```sql
DELETE FROM google.firestore.documents
WHERE databases_id = '{{ databases_id }}' --required
AND documents_id = '{{ documents_id }}' --required
AND documents_id_1 = '{{ documents_id_1 }}' --required
AND projectsId = '{{ projectsId }}' --required
AND current_document.exists = '{{ current_document.exists }}'
AND current_document.update_time = '{{ current_document.update_time }}'
AND request_options.request_tags = '{{ request_options.request_tags }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="batch_get"
    values={[
        { label: 'batch_get', value: 'batch_get' },
        { label: 'batch_write', value: 'batch_write' },
        { label: 'begin_transaction', value: 'begin_transaction' },
        { label: 'commit', value: 'commit' },
        { label: 'execute_pipeline', value: 'execute_pipeline' },
        { label: 'partition_query', value: 'partition_query' },
        { label: 'rollback', value: 'rollback' },
        { label: 'run_aggregation_query', value: 'run_aggregation_query' },
        { label: 'run_query', value: 'run_query' },
        { label: 'write', value: 'write' }
    ]}
>
<TabItem value="batch_get">

Gets multiple documents. Documents returned by this method are not guaranteed to be returned in the same order that they were requested.

```sql
EXEC google.firestore.documents.batch_get 
@databasesId='{{ databasesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"documents": "{{ documents }}", 
"mask": "{{ mask }}", 
"newTransaction": "{{ newTransaction }}", 
"readTime": "{{ readTime }}", 
"requestOptions": "{{ requestOptions }}", 
"transaction": "{{ transaction }}"
}'
;
```
</TabItem>
<TabItem value="batch_write">

Applies a batch of write operations. The BatchWrite method does not apply the write operations atomically and can apply them out of order. Method does not allow more than one write per document. Each write succeeds or fails independently. See the BatchWriteResponse for the success status of each write. If you require an atomically applied set of writes, use Commit instead.

```sql
EXEC google.firestore.documents.batch_write 
@databasesId='{{ databasesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"labels": "{{ labels }}", 
"requestOptions": "{{ requestOptions }}", 
"writes": "{{ writes }}"
}'
;
```
</TabItem>
<TabItem value="begin_transaction">

Starts a new transaction.

```sql
EXEC google.firestore.documents.begin_transaction 
@databasesId='{{ databasesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"options": "{{ options }}", 
"requestOptions": "{{ requestOptions }}"
}'
;
```
</TabItem>
<TabItem value="commit">

Commits a transaction, while optionally updating documents.

```sql
EXEC google.firestore.documents.commit 
@databasesId='{{ databasesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestOptions": "{{ requestOptions }}", 
"transaction": "{{ transaction }}", 
"writes": "{{ writes }}"
}'
;
```
</TabItem>
<TabItem value="execute_pipeline">

Executes a pipeline query.

```sql
EXEC google.firestore.documents.execute_pipeline 
@databasesId='{{ databasesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"autoCommitTransaction": {{ autoCommitTransaction }}, 
"newTransaction": "{{ newTransaction }}", 
"readTime": "{{ readTime }}", 
"requestOptions": "{{ requestOptions }}", 
"structuredPipeline": "{{ structuredPipeline }}", 
"transaction": "{{ transaction }}"
}'
;
```
</TabItem>
<TabItem value="partition_query">

Partitions a query by returning partition cursors that can be used to run the query in parallel. The returned partition cursors are split points that can be used by RunQuery as starting/end points for the query results.

```sql
EXEC google.firestore.documents.partition_query 
@databasesId='{{ databasesId }}' --required, 
@documentsId='{{ documentsId }}' --required, 
@documentsId1='{{ documentsId1 }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"pageSize": {{ pageSize }}, 
"pageToken": "{{ pageToken }}", 
"partitionCount": "{{ partitionCount }}", 
"readTime": "{{ readTime }}", 
"requestOptions": "{{ requestOptions }}", 
"structuredQuery": "{{ structuredQuery }}"
}'
;
```
</TabItem>
<TabItem value="rollback">

Rolls back a transaction.

```sql
EXEC google.firestore.documents.rollback 
@databasesId='{{ databasesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestOptions": "{{ requestOptions }}", 
"transaction": "{{ transaction }}"
}'
;
```
</TabItem>
<TabItem value="run_aggregation_query">

Runs an aggregation query. Rather than producing Document results like Firestore.RunQuery, this API allows running an aggregation to produce a series of AggregationResult server-side. High-Level Example: ``` -- Return the number of documents in table given a filter. SELECT COUNT(*) FROM ( SELECT * FROM k where a = true ); ```

```sql
EXEC google.firestore.documents.run_aggregation_query 
@databasesId='{{ databasesId }}' --required, 
@documentsId='{{ documentsId }}' --required, 
@documentsId1='{{ documentsId1 }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"explainOptions": "{{ explainOptions }}", 
"newTransaction": "{{ newTransaction }}", 
"readTime": "{{ readTime }}", 
"requestOptions": "{{ requestOptions }}", 
"structuredAggregationQuery": "{{ structuredAggregationQuery }}", 
"transaction": "{{ transaction }}"
}'
;
```
</TabItem>
<TabItem value="run_query">

Runs a query.

```sql
EXEC google.firestore.documents.run_query 
@databasesId='{{ databasesId }}' --required, 
@documentsId='{{ documentsId }}' --required, 
@documentsId1='{{ documentsId1 }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"explainOptions": "{{ explainOptions }}", 
"newTransaction": "{{ newTransaction }}", 
"readTime": "{{ readTime }}", 
"requestOptions": "{{ requestOptions }}", 
"structuredQuery": "{{ structuredQuery }}", 
"transaction": "{{ transaction }}"
}'
;
```
</TabItem>
<TabItem value="write">

Streams batches of document updates and deletes, in order. This method is only available via gRPC or WebChannel (not REST).

```sql
EXEC google.firestore.documents.write 
@databasesId='{{ databasesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"labels": "{{ labels }}", 
"requestOptions": "{{ requestOptions }}", 
"streamId": "{{ streamId }}", 
"streamToken": "{{ streamToken }}", 
"writes": "{{ writes }}"
}'
;
```
</TabItem>
</Tabs>
