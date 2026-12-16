--- 
title: git_repository_links
hide_title: false
hide_table_of_contents: false
keywords:
  - git_repository_links
  - developerconnect
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the git_repository_links resource in the google developerconnect service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>git_repository_links</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="git_repository_links" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.developerconnect.git_repository_links" /></td></tr>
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
    <td>Identifier. Resource name of the repository, in the format `projects/*/locations/*/connections/*/gitRepositoryLinks/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Allows clients to store small amounts of arbitrary data.</td>
</tr>
<tr>
    <td><CopyableCode code="cloneUri" /></td>
    <td><code>string</code></td>
    <td>Required. Git Clone URI.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Delete timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="gitProxyUri" /></td>
    <td><code>string</code></td>
    <td>Output only. URI to access the linked repository through the Git proxy. This field is only populated if the Git proxy is enabled for the connection.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Set to true when the connection is being set up or updated in the background.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. A system-assigned unique identifier for the GitRepositoryLink.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="webhookId" /></td>
    <td><code>string</code></td>
    <td>Output only. External ID of the webhook created for the repository.</td>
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
    <td>Identifier. Resource name of the repository, in the format `projects/*/locations/*/connections/*/gitRepositoryLinks/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Allows clients to store small amounts of arbitrary data.</td>
</tr>
<tr>
    <td><CopyableCode code="cloneUri" /></td>
    <td><code>string</code></td>
    <td>Required. Git Clone URI.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Delete timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="gitProxyUri" /></td>
    <td><code>string</code></td>
    <td>Output only. URI to access the linked repository through the Git proxy. This field is only populated if the Git proxy is enabled for the connection.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Set to true when the connection is being set up or updated in the background.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. A system-assigned unique identifier for the GitRepositoryLink.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="webhookId" /></td>
    <td><code>string</code></td>
    <td>Output only. External ID of the webhook created for the repository.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-git_repository_links_id"><code>git_repository_links_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single GitRepositoryLink.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists GitRepositoryLinks in a given project, location, and connection.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-git_repository_link_id"><code>git_repository_link_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a GitRepositoryLink. Upon linking a Git Repository, Developer Connect will configure the Git Repository to send webhook events to Developer Connect. Connections that use Firebase GitHub Application will have events forwarded to the Firebase service. Connections that use Gemini Code Assist will have events forwarded to Gemini Code Assist service. All other Connections will have events forwarded to Cloud Build.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-git_repository_links_id"><code>git_repository_links_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes a single GitRepositoryLink.</td>
</tr>
<tr>
    <td><a href="#diff_commit"><CopyableCode code="diff_commit" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-connectionsId"><code>connectionsId</code></a>, <a href="#parameter-gitRepositoryLinksId"><code>gitRepositoryLinksId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-baseSha"><code>baseSha</code></a>, <a href="#parameter-headSha"><code>headSha</code></a>, <a href="#parameter-pathFilters"><code>pathFilters</code></a></td>
    <td>Diff commits for a GitRepositoryLink.</td>
</tr>
<tr>
    <td><a href="#modify_pull_request"><CopyableCode code="modify_pull_request" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-connectionsId"><code>connectionsId</code></a>, <a href="#parameter-gitRepositoryLinksId"><code>gitRepositoryLinksId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Modifies a Pull Request in the remote SCM repository associated with a GitRepositoryLink.</td>
</tr>
<tr>
    <td><a href="#open_pull_request"><CopyableCode code="open_pull_request" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-connectionsId"><code>connectionsId</code></a>, <a href="#parameter-gitRepositoryLinksId"><code>gitRepositoryLinksId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Opens a Pull Request in the remote SCM repository associated with a GitRepositoryLink.</td>
</tr>
<tr>
    <td><a href="#process_bitbucket_cloud_webhook"><CopyableCode code="process_bitbucket_cloud_webhook" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-connectionsId"><code>connectionsId</code></a>, <a href="#parameter-gitRepositoryLinksId"><code>gitRepositoryLinksId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>ProcessBitbucketCloudWebhook is called by the external Bitbucket Cloud instances for notifying events.</td>
</tr>
<tr>
    <td><a href="#process_bitbucket_data_center_webhook"><CopyableCode code="process_bitbucket_data_center_webhook" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-connectionsId"><code>connectionsId</code></a>, <a href="#parameter-gitRepositoryLinksId"><code>gitRepositoryLinksId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>ProcessBitbucketDataCenterWebhook is called by the external Bitbucket Data Center instances for notifying events.</td>
</tr>
<tr>
    <td><a href="#processgitlab_enterprise_webhook"><CopyableCode code="processgitlab_enterprise_webhook" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-connectionsId"><code>connectionsId</code></a>, <a href="#parameter-gitRepositoryLinksId"><code>gitRepositoryLinksId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>ProcessGitLabEnterpriseWebhook is called by the external GitLab Enterprise instances for notifying events.</td>
</tr>
<tr>
    <td><a href="#processgitlab_webhook"><CopyableCode code="processgitlab_webhook" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-connectionsId"><code>connectionsId</code></a>, <a href="#parameter-gitRepositoryLinksId"><code>gitRepositoryLinksId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>ProcessGitLabWebhook is called by the GitLab.com for notifying events.</td>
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
<tr id="parameter-connectionsId">
    <td><CopyableCode code="connectionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-connections_id">
    <td><CopyableCode code="connections_id" /></td>
    <td><code>string</code></td>
    <td> (wire: connectionsId)</td>
</tr>
<tr id="parameter-gitRepositoryLinksId">
    <td><CopyableCode code="gitRepositoryLinksId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-git_repository_links_id">
    <td><CopyableCode code="git_repository_links_id" /></td>
    <td><code>string</code></td>
    <td> (wire: gitRepositoryLinksId)</td>
</tr>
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
<tr id="parameter-baseSha">
    <td><CopyableCode code="baseSha" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-git_repository_link_id">
    <td><CopyableCode code="git_repository_link_id" /></td>
    <td><code>string</code></td>
    <td> (wire: gitRepositoryLinkId)</td>
</tr>
<tr id="parameter-headSha">
    <td><CopyableCode code="headSha" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-pathFilters">
    <td><CopyableCode code="pathFilters" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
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

Gets details of a single GitRepositoryLink.

```sql
SELECT
name,
annotations,
cloneUri,
createTime,
deleteTime,
etag,
gitProxyUri,
labels,
reconciling,
uid,
updateTime,
webhookId
FROM google.developerconnect.git_repository_links
WHERE locations_id = '{{ locations_id }}' -- required
AND connections_id = '{{ connections_id }}' -- required
AND git_repository_links_id = '{{ git_repository_links_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists GitRepositoryLinks in a given project, location, and connection.

```sql
SELECT
name,
annotations,
cloneUri,
createTime,
deleteTime,
etag,
gitProxyUri,
labels,
reconciling,
uid,
updateTime,
webhookId
FROM google.developerconnect.git_repository_links
WHERE locations_id = '{{ locations_id }}' -- required
AND connections_id = '{{ connections_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a GitRepositoryLink. Upon linking a Git Repository, Developer Connect will configure the Git Repository to send webhook events to Developer Connect. Connections that use Firebase GitHub Application will have events forwarded to the Firebase service. Connections that use Gemini Code Assist will have events forwarded to Gemini Code Assist service. All other Connections will have events forwarded to Cloud Build.

```sql
INSERT INTO google.developerconnect.git_repository_links (
data__annotations,
data__cloneUri,
data__etag,
data__labels,
data__name,
locations_id,
connections_id,
projectsId,
git_repository_link_id,
request_id,
validate_only
)
SELECT 
'{{ annotations }}',
'{{ cloneUri }}',
'{{ etag }}',
'{{ labels }}',
'{{ name }}',
'{{ locations_id }}',
'{{ connections_id }}',
'{{ projectsId }}',
'{{ git_repository_link_id }}',
'{{ request_id }}',
'{{ validate_only }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: git_repository_links
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the git_repository_links resource.
    - name: connections_id
      value: "{{ connections_id }}"
      description: Required parameter for the git_repository_links resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the git_repository_links resource.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Optional. Allows clients to store small amounts of arbitrary data.
    - name: cloneUri
      value: "{{ cloneUri }}"
      description: |
        Required. Git Clone URI.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels as key value pairs
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Resource name of the repository, in the format \`projects/*/locations/*/connections/*/gitRepositoryLinks/*\`.
    - name: git_repository_link_id
      value: "{{ git_repository_link_id }}"
    - name: request_id
      value: "{{ request_id }}"
    - name: validate_only
      value: {{ validate_only }}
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

Deletes a single GitRepositoryLink.

```sql
DELETE FROM google.developerconnect.git_repository_links
WHERE locations_id = '{{ locations_id }}' --required
AND connections_id = '{{ connections_id }}' --required
AND git_repository_links_id = '{{ git_repository_links_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND request_id = '{{ request_id }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="diff_commit"
    values={[
        { label: 'diff_commit', value: 'diff_commit' },
        { label: 'modify_pull_request', value: 'modify_pull_request' },
        { label: 'open_pull_request', value: 'open_pull_request' },
        { label: 'process_bitbucket_cloud_webhook', value: 'process_bitbucket_cloud_webhook' },
        { label: 'process_bitbucket_data_center_webhook', value: 'process_bitbucket_data_center_webhook' },
        { label: 'processgitlab_enterprise_webhook', value: 'processgitlab_enterprise_webhook' },
        { label: 'processgitlab_webhook', value: 'processgitlab_webhook' }
    ]}
>
<TabItem value="diff_commit">

Diff commits for a GitRepositoryLink.

```sql
EXEC google.developerconnect.git_repository_links.diff_commit 
@locationsId='{{ locationsId }}' --required, 
@connectionsId='{{ connectionsId }}' --required, 
@gitRepositoryLinksId='{{ gitRepositoryLinksId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@baseSha='{{ baseSha }}', 
@headSha='{{ headSha }}', 
@pathFilters='{{ pathFilters }}'
;
```
</TabItem>
<TabItem value="modify_pull_request">

Modifies a Pull Request in the remote SCM repository associated with a GitRepositoryLink.

```sql
EXEC google.developerconnect.git_repository_links.modify_pull_request 
@locationsId='{{ locationsId }}' --required, 
@connectionsId='{{ connectionsId }}' --required, 
@gitRepositoryLinksId='{{ gitRepositoryLinksId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"baseRef": "{{ baseRef }}", 
"body": "{{ body }}", 
"pullRequestId": "{{ pullRequestId }}", 
"state": "{{ state }}", 
"title": "{{ title }}"
}'
;
```
</TabItem>
<TabItem value="open_pull_request">

Opens a Pull Request in the remote SCM repository associated with a GitRepositoryLink.

```sql
EXEC google.developerconnect.git_repository_links.open_pull_request 
@locationsId='{{ locationsId }}' --required, 
@connectionsId='{{ connectionsId }}' --required, 
@gitRepositoryLinksId='{{ gitRepositoryLinksId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"pullRequest": "{{ pullRequest }}"
}'
;
```
</TabItem>
<TabItem value="process_bitbucket_cloud_webhook">

ProcessBitbucketCloudWebhook is called by the external Bitbucket Cloud instances for notifying events.

```sql
EXEC google.developerconnect.git_repository_links.process_bitbucket_cloud_webhook 
@locationsId='{{ locationsId }}' --required, 
@connectionsId='{{ connectionsId }}' --required, 
@gitRepositoryLinksId='{{ gitRepositoryLinksId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"body": "{{ body }}"
}'
;
```
</TabItem>
<TabItem value="process_bitbucket_data_center_webhook">

ProcessBitbucketDataCenterWebhook is called by the external Bitbucket Data Center instances for notifying events.

```sql
EXEC google.developerconnect.git_repository_links.process_bitbucket_data_center_webhook 
@locationsId='{{ locationsId }}' --required, 
@connectionsId='{{ connectionsId }}' --required, 
@gitRepositoryLinksId='{{ gitRepositoryLinksId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"body": "{{ body }}"
}'
;
```
</TabItem>
<TabItem value="processgitlab_enterprise_webhook">

ProcessGitLabEnterpriseWebhook is called by the external GitLab Enterprise instances for notifying events.

```sql
EXEC google.developerconnect.git_repository_links.processgitlab_enterprise_webhook 
@locationsId='{{ locationsId }}' --required, 
@connectionsId='{{ connectionsId }}' --required, 
@gitRepositoryLinksId='{{ gitRepositoryLinksId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"body": "{{ body }}"
}'
;
```
</TabItem>
<TabItem value="processgitlab_webhook">

ProcessGitLabWebhook is called by the GitLab.com for notifying events.

```sql
EXEC google.developerconnect.git_repository_links.processgitlab_webhook 
@locationsId='{{ locationsId }}' --required, 
@connectionsId='{{ connectionsId }}' --required, 
@gitRepositoryLinksId='{{ gitRepositoryLinksId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"body": "{{ body }}"
}'
;
```
</TabItem>
</Tabs>
