--- 
title: rag_files
hide_title: false
hide_table_of_contents: false
keywords:
  - rag_files
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the rag_files resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>rag_files</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="rag_files" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.rag_files" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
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
    <td>Output only. The resource name of the RagFile.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this RagFile was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The description of the RagFile.</td>
</tr>
<tr>
    <td><CopyableCode code="directUploadSource" /></td>
    <td><code>object</code></td>
    <td>Output only. The RagFile is encapsulated and uploaded in the UploadRagFile request. (id: GoogleCloudAiplatformV1DirectUploadSource)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the RagFile. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="fileStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. State of the RagFile. (id: GoogleCloudAiplatformV1FileStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="gcsSource" /></td>
    <td><code>object</code></td>
    <td>Output only. Google Cloud Storage location of the RagFile. It does not support wildcards in the Cloud Storage uri for now. (id: GoogleCloudAiplatformV1GcsSource)</td>
</tr>
<tr>
    <td><CopyableCode code="googleDriveSource" /></td>
    <td><code>object</code></td>
    <td>Output only. Google Drive location. Supports importing individual files as well as Google Drive folders. (id: GoogleCloudAiplatformV1GoogleDriveSource)</td>
</tr>
<tr>
    <td><CopyableCode code="jiraSource" /></td>
    <td><code>object</code></td>
    <td>The RagFile is imported from a Jira query. (id: GoogleCloudAiplatformV1JiraSource)</td>
</tr>
<tr>
    <td><CopyableCode code="sharePointSources" /></td>
    <td><code>object</code></td>
    <td>The RagFile is imported from a SharePoint source. (id: GoogleCloudAiplatformV1SharePointSources)</td>
</tr>
<tr>
    <td><CopyableCode code="slackSource" /></td>
    <td><code>object</code></td>
    <td>The RagFile is imported from a Slack channel. (id: GoogleCloudAiplatformV1SlackSource)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this RagFile was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="userMetadata" /></td>
    <td><code>string</code></td>
    <td>Output only. The metadata for metadata search. The user_metadata Needs to be in JSON format.</td>
</tr>
</tbody>
</table>
</TabItem>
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
    <td>Output only. The resource name of the RagFile.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this RagFile was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The description of the RagFile.</td>
</tr>
<tr>
    <td><CopyableCode code="directUploadSource" /></td>
    <td><code>object</code></td>
    <td>Output only. The RagFile is encapsulated and uploaded in the UploadRagFile request. (id: GoogleCloudAiplatformV1DirectUploadSource)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the RagFile. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="fileStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. State of the RagFile. (id: GoogleCloudAiplatformV1FileStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="gcsSource" /></td>
    <td><code>object</code></td>
    <td>Output only. Google Cloud Storage location of the RagFile. It does not support wildcards in the Cloud Storage uri for now. (id: GoogleCloudAiplatformV1GcsSource)</td>
</tr>
<tr>
    <td><CopyableCode code="googleDriveSource" /></td>
    <td><code>object</code></td>
    <td>Output only. Google Drive location. Supports importing individual files as well as Google Drive folders. (id: GoogleCloudAiplatformV1GoogleDriveSource)</td>
</tr>
<tr>
    <td><CopyableCode code="jiraSource" /></td>
    <td><code>object</code></td>
    <td>The RagFile is imported from a Jira query. (id: GoogleCloudAiplatformV1JiraSource)</td>
</tr>
<tr>
    <td><CopyableCode code="sharePointSources" /></td>
    <td><code>object</code></td>
    <td>The RagFile is imported from a SharePoint source. (id: GoogleCloudAiplatformV1SharePointSources)</td>
</tr>
<tr>
    <td><CopyableCode code="slackSource" /></td>
    <td><code>object</code></td>
    <td>The RagFile is imported from a Slack channel. (id: GoogleCloudAiplatformV1SlackSource)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this RagFile was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="userMetadata" /></td>
    <td><code>string</code></td>
    <td>Output only. The metadata for metadata search. The user_metadata Needs to be in JSON format.</td>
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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-rag_corpora_id"><code>rag_corpora_id</code></a>, <a href="#parameter-rag_files_id"><code>rag_files_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a RagFile.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-rag_corpora_id"><code>rag_corpora_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists RagFiles in a RagCorpus.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-rag_corpora_id"><code>rag_corpora_id</code></a>, <a href="#parameter-rag_files_id"><code>rag_files_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force_delete"><code>force_delete</code></a></td>
    <td>Deletes a RagFile.</td>
</tr>
<tr>
    <td><a href="#import"><CopyableCode code="import" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-ragCorporaId"><code>ragCorporaId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Import files from Google Cloud Storage or Google Drive into a RagCorpus.</td>
</tr>
<tr>
    <td><a href="#upload"><CopyableCode code="upload" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-ragCorporaId"><code>ragCorporaId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Upload a file into a RagCorpus.</td>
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
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-ragCorporaId">
    <td><CopyableCode code="ragCorporaId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-rag_corpora_id">
    <td><CopyableCode code="rag_corpora_id" /></td>
    <td><code>string</code></td>
    <td> (wire: ragCorporaId)</td>
</tr>
<tr id="parameter-rag_files_id">
    <td><CopyableCode code="rag_files_id" /></td>
    <td><code>string</code></td>
    <td> (wire: ragFilesId)</td>
</tr>
<tr id="parameter-force_delete">
    <td><CopyableCode code="force_delete" /></td>
    <td><code>boolean</code></td>
    <td> (wire: forceDelete)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets a RagFile.

```sql
SELECT
name,
createTime,
description,
directUploadSource,
displayName,
fileStatus,
gcsSource,
googleDriveSource,
jiraSource,
sharePointSources,
slackSource,
updateTime,
userMetadata
FROM google.aiplatform.rag_files
WHERE locations_id = '{{ locations_id }}' -- required
AND rag_corpora_id = '{{ rag_corpora_id }}' -- required
AND rag_files_id = '{{ rag_files_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists RagFiles in a RagCorpus.

```sql
SELECT
name,
createTime,
description,
directUploadSource,
displayName,
fileStatus,
gcsSource,
googleDriveSource,
jiraSource,
sharePointSources,
slackSource,
updateTime,
userMetadata
FROM google.aiplatform.rag_files
WHERE locations_id = '{{ locations_id }}' -- required
AND rag_corpora_id = '{{ rag_corpora_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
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

Deletes a RagFile.

```sql
DELETE FROM google.aiplatform.rag_files
WHERE locations_id = '{{ locations_id }}' --required
AND rag_corpora_id = '{{ rag_corpora_id }}' --required
AND rag_files_id = '{{ rag_files_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force_delete = '{{ force_delete }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="import"
    values={[
        { label: 'import', value: 'import' },
        { label: 'upload', value: 'upload' }
    ]}
>
<TabItem value="import">

Import files from Google Cloud Storage or Google Drive into a RagCorpus.

```sql
EXEC google.aiplatform.rag_files.import 
@locationsId='{{ locationsId }}' --required, 
@ragCorporaId='{{ ragCorporaId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"importRagFilesConfig": "{{ importRagFilesConfig }}"
}'
;
```
</TabItem>
<TabItem value="upload">

Upload a file into a RagCorpus.

```sql
EXEC google.aiplatform.rag_files.upload 
@locationsId='{{ locationsId }}' --required, 
@ragCorporaId='{{ ragCorporaId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"ragFile": "{{ ragFile }}", 
"uploadRagFileConfig": "{{ uploadRagFileConfig }}"
}'
;
```
</TabItem>
</Tabs>
