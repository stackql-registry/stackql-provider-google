--- 
title: versions
hide_title: false
hide_table_of_contents: false
keywords:
  - versions
  - secretmanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the versions resource in the google secretmanager service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>versions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="versions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.secretmanager.versions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_secrets_versions_get"
    values={[
        { label: 'projects_locations_secrets_versions_get', value: 'projects_locations_secrets_versions_get' },
        { label: 'get', value: 'get' },
        { label: 'projects_locations_secrets_versions_list', value: 'projects_locations_secrets_versions_list' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="projects_locations_secrets_versions_get">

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
    <td>Output only. The resource name of the SecretVersion in the format `projects/*/secrets/*/versions/*`. SecretVersion IDs in a Secret start at 1 and are incremented for each subsequent version of the secret.</td>
</tr>
<tr>
    <td><CopyableCode code="clientSpecifiedPayloadChecksum" /></td>
    <td><code>boolean</code></td>
    <td>Output only. True if payload checksum specified in SecretPayload object has been received by SecretManagerService on SecretManagerService.AddSecretVersion.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the SecretVersion was created.</td>
</tr>
<tr>
    <td><CopyableCode code="customerManagedEncryption" /></td>
    <td><code>object</code></td>
    <td>Output only. The customer-managed encryption status of the SecretVersion. Only populated if customer-managed encryption is used and Secret is a regionalized secret. (id: CustomerManagedEncryptionStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="destroyTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time this SecretVersion was destroyed. Only present if state is DESTROYED.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. Etag of the currently stored SecretVersion.</td>
</tr>
<tr>
    <td><CopyableCode code="replicationStatus" /></td>
    <td><code>object</code></td>
    <td>The replication status of the SecretVersion. (id: ReplicationStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="scheduledDestroyTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. Output only. Scheduled destroy time for secret version. This is a part of the Delayed secret version destroy feature. For a Secret with a valid version destroy TTL, when a secert version is destroyed, version is moved to disabled state and it is scheduled for destruction Version is destroyed only after the scheduled_destroy_time.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the SecretVersion. (STATE_UNSPECIFIED, ENABLED, DISABLED, DESTROYED)</td>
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
    <td>Output only. The resource name of the SecretVersion in the format `projects/*/secrets/*/versions/*`. SecretVersion IDs in a Secret start at 1 and are incremented for each subsequent version of the secret.</td>
</tr>
<tr>
    <td><CopyableCode code="clientSpecifiedPayloadChecksum" /></td>
    <td><code>boolean</code></td>
    <td>Output only. True if payload checksum specified in SecretPayload object has been received by SecretManagerService on SecretManagerService.AddSecretVersion.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the SecretVersion was created.</td>
</tr>
<tr>
    <td><CopyableCode code="customerManagedEncryption" /></td>
    <td><code>object</code></td>
    <td>Output only. The customer-managed encryption status of the SecretVersion. Only populated if customer-managed encryption is used and Secret is a regionalized secret. (id: CustomerManagedEncryptionStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="destroyTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time this SecretVersion was destroyed. Only present if state is DESTROYED.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. Etag of the currently stored SecretVersion.</td>
</tr>
<tr>
    <td><CopyableCode code="replicationStatus" /></td>
    <td><code>object</code></td>
    <td>The replication status of the SecretVersion. (id: ReplicationStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="scheduledDestroyTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. Output only. Scheduled destroy time for secret version. This is a part of the Delayed secret version destroy feature. For a Secret with a valid version destroy TTL, when a secert version is destroyed, version is moved to disabled state and it is scheduled for destruction Version is destroyed only after the scheduled_destroy_time.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the SecretVersion. (STATE_UNSPECIFIED, ENABLED, DISABLED, DESTROYED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_secrets_versions_list">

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
    <td>Output only. The resource name of the SecretVersion in the format `projects/*/secrets/*/versions/*`. SecretVersion IDs in a Secret start at 1 and are incremented for each subsequent version of the secret.</td>
</tr>
<tr>
    <td><CopyableCode code="clientSpecifiedPayloadChecksum" /></td>
    <td><code>boolean</code></td>
    <td>Output only. True if payload checksum specified in SecretPayload object has been received by SecretManagerService on SecretManagerService.AddSecretVersion.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the SecretVersion was created.</td>
</tr>
<tr>
    <td><CopyableCode code="customerManagedEncryption" /></td>
    <td><code>object</code></td>
    <td>Output only. The customer-managed encryption status of the SecretVersion. Only populated if customer-managed encryption is used and Secret is a regionalized secret. (id: CustomerManagedEncryptionStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="destroyTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time this SecretVersion was destroyed. Only present if state is DESTROYED.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. Etag of the currently stored SecretVersion.</td>
</tr>
<tr>
    <td><CopyableCode code="replicationStatus" /></td>
    <td><code>object</code></td>
    <td>The replication status of the SecretVersion. (id: ReplicationStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="scheduledDestroyTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. Output only. Scheduled destroy time for secret version. This is a part of the Delayed secret version destroy feature. For a Secret with a valid version destroy TTL, when a secert version is destroyed, version is moved to disabled state and it is scheduled for destruction Version is destroyed only after the scheduled_destroy_time.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the SecretVersion. (STATE_UNSPECIFIED, ENABLED, DISABLED, DESTROYED)</td>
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
    <td>Output only. The resource name of the SecretVersion in the format `projects/*/secrets/*/versions/*`. SecretVersion IDs in a Secret start at 1 and are incremented for each subsequent version of the secret.</td>
</tr>
<tr>
    <td><CopyableCode code="clientSpecifiedPayloadChecksum" /></td>
    <td><code>boolean</code></td>
    <td>Output only. True if payload checksum specified in SecretPayload object has been received by SecretManagerService on SecretManagerService.AddSecretVersion.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the SecretVersion was created.</td>
</tr>
<tr>
    <td><CopyableCode code="customerManagedEncryption" /></td>
    <td><code>object</code></td>
    <td>Output only. The customer-managed encryption status of the SecretVersion. Only populated if customer-managed encryption is used and Secret is a regionalized secret. (id: CustomerManagedEncryptionStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="destroyTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time this SecretVersion was destroyed. Only present if state is DESTROYED.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. Etag of the currently stored SecretVersion.</td>
</tr>
<tr>
    <td><CopyableCode code="replicationStatus" /></td>
    <td><code>object</code></td>
    <td>The replication status of the SecretVersion. (id: ReplicationStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="scheduledDestroyTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. Output only. Scheduled destroy time for secret version. This is a part of the Delayed secret version destroy feature. For a Secret with a valid version destroy TTL, when a secert version is destroyed, version is moved to disabled state and it is scheduled for destruction Version is destroyed only after the scheduled_destroy_time.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the SecretVersion. (STATE_UNSPECIFIED, ENABLED, DISABLED, DESTROYED)</td>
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
    <td><a href="#projects_locations_secrets_versions_get"><CopyableCode code="projects_locations_secrets_versions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-secrets_id"><code>secrets_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets metadata for a SecretVersion. `projects/*/secrets/*/versions/latest` is an alias to the most recently created SecretVersion.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-secrets_id"><code>secrets_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets metadata for a SecretVersion. `projects/*/secrets/*/versions/latest` is an alias to the most recently created SecretVersion.</td>
</tr>
<tr>
    <td><a href="#projects_locations_secrets_versions_list"><CopyableCode code="projects_locations_secrets_versions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-secrets_id"><code>secrets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists SecretVersions. This call does not return secret data.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-secrets_id"><code>secrets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists SecretVersions. This call does not return secret data.</td>
</tr>
<tr>
    <td><a href="#projects_locations_secrets_versions_destroy"><CopyableCode code="projects_locations_secrets_versions_destroy" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-secrets_id"><code>secrets_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Destroys a SecretVersion. Sets the state of the SecretVersion to DESTROYED and irrevocably destroys the secret data.</td>
</tr>
<tr>
    <td><a href="#destroy"><CopyableCode code="destroy" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-secrets_id"><code>secrets_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Destroys a SecretVersion. Sets the state of the SecretVersion to DESTROYED and irrevocably destroys the secret data.</td>
</tr>
<tr>
    <td><a href="#access"><CopyableCode code="access" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-secretsId"><code>secretsId</code></a>, <a href="#parameter-versionsId"><code>versionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Accesses a SecretVersion. This call returns the secret data. `projects/*/secrets/*/versions/latest` is an alias to the most recently created SecretVersion.</td>
</tr>
<tr>
    <td><a href="#disable"><CopyableCode code="disable" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-secretsId"><code>secretsId</code></a>, <a href="#parameter-versionsId"><code>versionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Disables a SecretVersion. Sets the state of the SecretVersion to DISABLED.</td>
</tr>
<tr>
    <td><a href="#enable"><CopyableCode code="enable" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-secretsId"><code>secretsId</code></a>, <a href="#parameter-versionsId"><code>versionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Enables a SecretVersion. Sets the state of the SecretVersion to ENABLED.</td>
</tr>
<tr>
    <td><a href="#projects_locations_secrets_versions_access"><CopyableCode code="projects_locations_secrets_versions_access" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-secretsId"><code>secretsId</code></a>, <a href="#parameter-versionsId"><code>versionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Accesses a SecretVersion. This call returns the secret data. `projects/*/secrets/*/versions/latest` is an alias to the most recently created SecretVersion.</td>
</tr>
<tr>
    <td><a href="#projects_locations_secrets_versions_disable"><CopyableCode code="projects_locations_secrets_versions_disable" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-secretsId"><code>secretsId</code></a>, <a href="#parameter-versionsId"><code>versionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Disables a SecretVersion. Sets the state of the SecretVersion to DISABLED.</td>
</tr>
<tr>
    <td><a href="#projects_locations_secrets_versions_enable"><CopyableCode code="projects_locations_secrets_versions_enable" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-secretsId"><code>secretsId</code></a>, <a href="#parameter-versionsId"><code>versionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Enables a SecretVersion. Sets the state of the SecretVersion to ENABLED.</td>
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
<tr id="parameter-secretsId">
    <td><CopyableCode code="secretsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-secrets_id">
    <td><CopyableCode code="secrets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: secretsId)</td>
</tr>
<tr id="parameter-versionsId">
    <td><CopyableCode code="versionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-versions_id">
    <td><CopyableCode code="versions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: versionsId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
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
    defaultValue="projects_locations_secrets_versions_get"
    values={[
        { label: 'projects_locations_secrets_versions_get', value: 'projects_locations_secrets_versions_get' },
        { label: 'get', value: 'get' },
        { label: 'projects_locations_secrets_versions_list', value: 'projects_locations_secrets_versions_list' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="projects_locations_secrets_versions_get">

Gets metadata for a SecretVersion. `projects/*/secrets/*/versions/latest` is an alias to the most recently created SecretVersion.

```sql
SELECT
name,
clientSpecifiedPayloadChecksum,
createTime,
customerManagedEncryption,
destroyTime,
etag,
replicationStatus,
scheduledDestroyTime,
state
FROM google.secretmanager.versions
WHERE locations_id = '{{ locations_id }}' -- required
AND secrets_id = '{{ secrets_id }}' -- required
AND versions_id = '{{ versions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="get">

Gets metadata for a SecretVersion. `projects/*/secrets/*/versions/latest` is an alias to the most recently created SecretVersion.

```sql
SELECT
name,
clientSpecifiedPayloadChecksum,
createTime,
customerManagedEncryption,
destroyTime,
etag,
replicationStatus,
scheduledDestroyTime,
state
FROM google.secretmanager.versions
WHERE secrets_id = '{{ secrets_id }}' -- required
AND versions_id = '{{ versions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_secrets_versions_list">

Lists SecretVersions. This call does not return secret data.

```sql
SELECT
name,
clientSpecifiedPayloadChecksum,
createTime,
customerManagedEncryption,
destroyTime,
etag,
replicationStatus,
scheduledDestroyTime,
state
FROM google.secretmanager.versions
WHERE locations_id = '{{ locations_id }}' -- required
AND secrets_id = '{{ secrets_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="list">

Lists SecretVersions. This call does not return secret data.

```sql
SELECT
name,
clientSpecifiedPayloadChecksum,
createTime,
customerManagedEncryption,
destroyTime,
etag,
replicationStatus,
scheduledDestroyTime,
state
FROM google.secretmanager.versions
WHERE secrets_id = '{{ secrets_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_secrets_versions_destroy"
    values={[
        { label: 'projects_locations_secrets_versions_destroy', value: 'projects_locations_secrets_versions_destroy' },
        { label: 'destroy', value: 'destroy' }
    ]}
>
<TabItem value="projects_locations_secrets_versions_destroy">

Destroys a SecretVersion. Sets the state of the SecretVersion to DESTROYED and irrevocably destroys the secret data.

```sql
DELETE FROM google.secretmanager.versions
WHERE locations_id = '{{ locations_id }}' --required
AND secrets_id = '{{ secrets_id }}' --required
AND versions_id = '{{ versions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="destroy">

Destroys a SecretVersion. Sets the state of the SecretVersion to DESTROYED and irrevocably destroys the secret data.

```sql
DELETE FROM google.secretmanager.versions
WHERE secrets_id = '{{ secrets_id }}' --required
AND versions_id = '{{ versions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="access"
    values={[
        { label: 'access', value: 'access' },
        { label: 'disable', value: 'disable' },
        { label: 'enable', value: 'enable' },
        { label: 'projects_locations_secrets_versions_access', value: 'projects_locations_secrets_versions_access' },
        { label: 'projects_locations_secrets_versions_disable', value: 'projects_locations_secrets_versions_disable' },
        { label: 'projects_locations_secrets_versions_enable', value: 'projects_locations_secrets_versions_enable' }
    ]}
>
<TabItem value="access">

Accesses a SecretVersion. This call returns the secret data. `projects/*/secrets/*/versions/latest` is an alias to the most recently created SecretVersion.

```sql
EXEC google.secretmanager.versions.access 
@secretsId='{{ secretsId }}' --required, 
@versionsId='{{ versionsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="disable">

Disables a SecretVersion. Sets the state of the SecretVersion to DISABLED.

```sql
EXEC google.secretmanager.versions.disable 
@secretsId='{{ secretsId }}' --required, 
@versionsId='{{ versionsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"etag": "{{ etag }}"
}'
;
```
</TabItem>
<TabItem value="enable">

Enables a SecretVersion. Sets the state of the SecretVersion to ENABLED.

```sql
EXEC google.secretmanager.versions.enable 
@secretsId='{{ secretsId }}' --required, 
@versionsId='{{ versionsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"etag": "{{ etag }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_secrets_versions_access">

Accesses a SecretVersion. This call returns the secret data. `projects/*/secrets/*/versions/latest` is an alias to the most recently created SecretVersion.

```sql
EXEC google.secretmanager.versions.projects_locations_secrets_versions_access 
@locationsId='{{ locationsId }}' --required, 
@secretsId='{{ secretsId }}' --required, 
@versionsId='{{ versionsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_secrets_versions_disable">

Disables a SecretVersion. Sets the state of the SecretVersion to DISABLED.

```sql
EXEC google.secretmanager.versions.projects_locations_secrets_versions_disable 
@locationsId='{{ locationsId }}' --required, 
@secretsId='{{ secretsId }}' --required, 
@versionsId='{{ versionsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"etag": "{{ etag }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_secrets_versions_enable">

Enables a SecretVersion. Sets the state of the SecretVersion to ENABLED.

```sql
EXEC google.secretmanager.versions.projects_locations_secrets_versions_enable 
@locationsId='{{ locationsId }}' --required, 
@secretsId='{{ secretsId }}' --required, 
@versionsId='{{ versionsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"etag": "{{ etag }}"
}'
;
```
</TabItem>
</Tabs>
