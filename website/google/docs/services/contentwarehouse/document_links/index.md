--- 
title: document_links
hide_title: false
hide_table_of_contents: false
keywords:
  - document_links
  - contentwarehouse
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: Query, deploy and manage google resources using SQL
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>document_links</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="document_links" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.contentwarehouse.document_links" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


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
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-documents_id"><code>documents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Create a link between a source document and a target document.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-documents_id"><code>documents_id</code></a>, <a href="#parameter-document_links_id"><code>document_links_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Remove the link between the source and target documents.</td>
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
<tr id="parameter-document_links_id">
    <td><CopyableCode code="document_links_id" /></td>
    <td><code>string</code></td>
    <td> (wire: documentLinksId)</td>
</tr>
<tr id="parameter-documents_id">
    <td><CopyableCode code="documents_id" /></td>
    <td><code>string</code></td>
    <td> (wire: documentsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
</tbody>
</table>

## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Create a link between a source document and a target document.

```sql
INSERT INTO google.contentwarehouse.document_links (
data__documentLink,
data__requestMetadata,
locations_id,
documents_id,
projectsId
)
SELECT 
'{{ documentLink }}',
'{{ requestMetadata }}',
'{{ locations_id }}',
'{{ documents_id }}',
'{{ projectsId }}'
RETURNING
name,
createTime,
description,
sourceDocumentReference,
state,
targetDocumentReference,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: document_links
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the document_links resource.
    - name: documents_id
      value: "{{ documents_id }}"
      description: Required parameter for the document_links resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the document_links resource.
    - name: documentLink
      description: |
        Required. Document links associated with the source documents (source_document_id).
      value:
        createTime: "{{ createTime }}"
        description: "{{ description }}"
        name: "{{ name }}"
        sourceDocumentReference:
          createTime: "{{ createTime }}"
          deleteTime: "{{ deleteTime }}"
          displayName: "{{ displayName }}"
          documentIsFolder: {{ documentIsFolder }}
          documentIsLegalHoldFolder: {{ documentIsLegalHoldFolder }}
          documentIsRetentionFolder: {{ documentIsRetentionFolder }}
          documentName: "{{ documentName }}"
          snippet: "{{ snippet }}"
          updateTime: "{{ updateTime }}"
        state: "{{ state }}"
        targetDocumentReference:
          createTime: "{{ createTime }}"
          deleteTime: "{{ deleteTime }}"
          displayName: "{{ displayName }}"
          documentIsFolder: {{ documentIsFolder }}
          documentIsLegalHoldFolder: {{ documentIsLegalHoldFolder }}
          documentIsRetentionFolder: {{ documentIsRetentionFolder }}
          documentName: "{{ documentName }}"
          snippet: "{{ snippet }}"
          updateTime: "{{ updateTime }}"
        updateTime: "{{ updateTime }}"
    - name: requestMetadata
      description: |
        The meta information collected about the document creator, used to enforce access control for the service.
      value:
        userInfo:
          groupIds:
            - "{{ groupIds }}"
          id: "{{ id }}"
`}</CodeBlock>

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

Remove the link between the source and target documents.

```sql
DELETE FROM google.contentwarehouse.document_links
WHERE locations_id = '{{ locations_id }}' --required
AND documents_id = '{{ documents_id }}' --required
AND document_links_id = '{{ document_links_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
