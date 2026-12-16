--- 
title: app_profiles
hide_title: false
hide_table_of_contents: false
keywords:
  - app_profiles
  - bigtableadmin
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the app_profiles resource in the google bigtableadmin service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>app_profiles</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="app_profiles" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.bigtableadmin.app_profiles" /></td></tr>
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
    <td>The unique name of the app profile, up to 50 characters long. Values are of the form `projects/&#123;project&#125;/instances/&#123;instance&#125;/appProfiles/_a-zA-Z0-9*`.</td>
</tr>
<tr>
    <td><CopyableCode code="dataBoostIsolationReadOnly" /></td>
    <td><code>object</code></td>
    <td>Specifies that this app profile is intended for read-only usage via the Data Boost feature. (id: DataBoostIsolationReadOnly)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Long form description of the use case for this AppProfile.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Strongly validated etag for optimistic concurrency control. Preserve the value returned from `GetAppProfile` when calling `UpdateAppProfile` to fail the request if there has been a modification in the meantime. The `update_mask` of the request need not include `etag` for this protection to apply. See [Wikipedia](https://en.wikipedia.org/wiki/HTTP_ETag) and [RFC 7232](https://tools.ietf.org/html/rfc7232#section-2.3) for more details.</td>
</tr>
<tr>
    <td><CopyableCode code="multiClusterRoutingUseAny" /></td>
    <td><code>object</code></td>
    <td>Use a multi-cluster routing policy. (id: MultiClusterRoutingUseAny)</td>
</tr>
<tr>
    <td><CopyableCode code="priority" /></td>
    <td><code>string</code></td>
    <td>This field has been deprecated in favor of `standard_isolation.priority`. If you set this field, `standard_isolation.priority` will be set instead. The priority of requests sent using this app profile. (PRIORITY_UNSPECIFIED, PRIORITY_LOW, PRIORITY_MEDIUM, PRIORITY_HIGH)</td>
</tr>
<tr>
    <td><CopyableCode code="singleClusterRouting" /></td>
    <td><code>object</code></td>
    <td>Use a single-cluster routing policy. (id: SingleClusterRouting)</td>
</tr>
<tr>
    <td><CopyableCode code="standardIsolation" /></td>
    <td><code>object</code></td>
    <td>The standard options used for isolating this app profile's traffic from other use cases. (id: StandardIsolation)</td>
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
    <td>The unique name of the app profile, up to 50 characters long. Values are of the form `projects/&#123;project&#125;/instances/&#123;instance&#125;/appProfiles/_a-zA-Z0-9*`.</td>
</tr>
<tr>
    <td><CopyableCode code="dataBoostIsolationReadOnly" /></td>
    <td><code>object</code></td>
    <td>Specifies that this app profile is intended for read-only usage via the Data Boost feature. (id: DataBoostIsolationReadOnly)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Long form description of the use case for this AppProfile.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Strongly validated etag for optimistic concurrency control. Preserve the value returned from `GetAppProfile` when calling `UpdateAppProfile` to fail the request if there has been a modification in the meantime. The `update_mask` of the request need not include `etag` for this protection to apply. See [Wikipedia](https://en.wikipedia.org/wiki/HTTP_ETag) and [RFC 7232](https://tools.ietf.org/html/rfc7232#section-2.3) for more details.</td>
</tr>
<tr>
    <td><CopyableCode code="multiClusterRoutingUseAny" /></td>
    <td><code>object</code></td>
    <td>Use a multi-cluster routing policy. (id: MultiClusterRoutingUseAny)</td>
</tr>
<tr>
    <td><CopyableCode code="priority" /></td>
    <td><code>string</code></td>
    <td>This field has been deprecated in favor of `standard_isolation.priority`. If you set this field, `standard_isolation.priority` will be set instead. The priority of requests sent using this app profile. (PRIORITY_UNSPECIFIED, PRIORITY_LOW, PRIORITY_MEDIUM, PRIORITY_HIGH)</td>
</tr>
<tr>
    <td><CopyableCode code="singleClusterRouting" /></td>
    <td><code>object</code></td>
    <td>Use a single-cluster routing policy. (id: SingleClusterRouting)</td>
</tr>
<tr>
    <td><CopyableCode code="standardIsolation" /></td>
    <td><code>object</code></td>
    <td>The standard options used for isolating this app profile's traffic from other use cases. (id: StandardIsolation)</td>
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
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-app_profiles_id"><code>app_profiles_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets information about an app profile.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists information about app profiles in an instance.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-app_profile_id"><code>app_profile_id</code></a>, <a href="#parameter-ignore_warnings"><code>ignore_warnings</code></a></td>
    <td>Creates an app profile within an instance.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-app_profiles_id"><code>app_profiles_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-ignore_warnings"><code>ignore_warnings</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an app profile within an instance.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-app_profiles_id"><code>app_profiles_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-ignore_warnings"><code>ignore_warnings</code></a></td>
    <td>Deletes an app profile from an instance.</td>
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
<tr id="parameter-app_profiles_id">
    <td><CopyableCode code="app_profiles_id" /></td>
    <td><code>string</code></td>
    <td> (wire: appProfilesId)</td>
</tr>
<tr id="parameter-instances_id">
    <td><CopyableCode code="instances_id" /></td>
    <td><code>string</code></td>
    <td> (wire: instancesId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-app_profile_id">
    <td><CopyableCode code="app_profile_id" /></td>
    <td><code>string</code></td>
    <td> (wire: appProfileId)</td>
</tr>
<tr id="parameter-ignore_warnings">
    <td><CopyableCode code="ignore_warnings" /></td>
    <td><code>boolean</code></td>
    <td> (wire: ignoreWarnings)</td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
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

Gets information about an app profile.

```sql
SELECT
name,
dataBoostIsolationReadOnly,
description,
etag,
multiClusterRoutingUseAny,
priority,
singleClusterRouting,
standardIsolation
FROM google.bigtableadmin.app_profiles
WHERE instances_id = '{{ instances_id }}' -- required
AND app_profiles_id = '{{ app_profiles_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists information about app profiles in an instance.

```sql
SELECT
name,
dataBoostIsolationReadOnly,
description,
etag,
multiClusterRoutingUseAny,
priority,
singleClusterRouting,
standardIsolation
FROM google.bigtableadmin.app_profiles
WHERE instances_id = '{{ instances_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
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

Creates an app profile within an instance.

```sql
INSERT INTO google.bigtableadmin.app_profiles (
data__dataBoostIsolationReadOnly,
data__description,
data__etag,
data__multiClusterRoutingUseAny,
data__name,
data__priority,
data__singleClusterRouting,
data__standardIsolation,
instances_id,
projectsId,
app_profile_id,
ignore_warnings
)
SELECT 
'{{ dataBoostIsolationReadOnly }}',
'{{ description }}',
'{{ etag }}',
'{{ multiClusterRoutingUseAny }}',
'{{ name }}',
'{{ priority }}',
'{{ singleClusterRouting }}',
'{{ standardIsolation }}',
'{{ instances_id }}',
'{{ projectsId }}',
'{{ app_profile_id }}',
'{{ ignore_warnings }}'
RETURNING
name,
dataBoostIsolationReadOnly,
description,
etag,
multiClusterRoutingUseAny,
priority,
singleClusterRouting,
standardIsolation
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: app_profiles
  props:
    - name: instances_id
      value: "{{ instances_id }}"
      description: Required parameter for the app_profiles resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the app_profiles resource.
    - name: dataBoostIsolationReadOnly
      description: |
        Specifies that this app profile is intended for read-only usage via the Data Boost feature.
      value:
        computeBillingOwner: "{{ computeBillingOwner }}"
    - name: description
      value: "{{ description }}"
      description: |
        Long form description of the use case for this AppProfile.
    - name: etag
      value: "{{ etag }}"
      description: |
        Strongly validated etag for optimistic concurrency control. Preserve the value returned from \`GetAppProfile\` when calling \`UpdateAppProfile\` to fail the request if there has been a modification in the meantime. The \`update_mask\` of the request need not include \`etag\` for this protection to apply. See [Wikipedia](https://en.wikipedia.org/wiki/HTTP_ETag) and [RFC 7232](https://tools.ietf.org/html/rfc7232#section-2.3) for more details.
    - name: multiClusterRoutingUseAny
      description: |
        Use a multi-cluster routing policy.
      value:
        clusterIds:
          - "{{ clusterIds }}"
        rowAffinity: "{{ rowAffinity }}"
    - name: name
      value: "{{ name }}"
      description: |
        The unique name of the app profile, up to 50 characters long. Values are of the form \`projects/{project}/instances/{instance}/appProfiles/_a-zA-Z0-9*\`.
    - name: priority
      value: "{{ priority }}"
      description: |
        This field has been deprecated in favor of \`standard_isolation.priority\`. If you set this field, \`standard_isolation.priority\` will be set instead. The priority of requests sent using this app profile.
      valid_values: ['PRIORITY_UNSPECIFIED', 'PRIORITY_LOW', 'PRIORITY_MEDIUM', 'PRIORITY_HIGH']
    - name: singleClusterRouting
      description: |
        Use a single-cluster routing policy.
      value:
        allowTransactionalWrites: {{ allowTransactionalWrites }}
        clusterId: "{{ clusterId }}"
    - name: standardIsolation
      description: |
        The standard options used for isolating this app profile's traffic from other use cases.
      value:
        memoryConfig: "{{ memoryConfig }}"
        priority: "{{ priority }}"
    - name: app_profile_id
      value: "{{ app_profile_id }}"
    - name: ignore_warnings
      value: {{ ignore_warnings }}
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

Updates an app profile within an instance.

```sql
UPDATE google.bigtableadmin.app_profiles
SET 
data__dataBoostIsolationReadOnly = '{{ dataBoostIsolationReadOnly }}',
data__description = '{{ description }}',
data__etag = '{{ etag }}',
data__multiClusterRoutingUseAny = '{{ multiClusterRoutingUseAny }}',
data__name = '{{ name }}',
data__priority = '{{ priority }}',
data__singleClusterRouting = '{{ singleClusterRouting }}',
data__standardIsolation = '{{ standardIsolation }}'
WHERE 
instances_id = '{{ instances_id }}' --required
AND app_profiles_id = '{{ app_profiles_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND ignore_warnings = {{ ignore_warnings}}
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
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

Deletes an app profile from an instance.

```sql
DELETE FROM google.bigtableadmin.app_profiles
WHERE instances_id = '{{ instances_id }}' --required
AND app_profiles_id = '{{ app_profiles_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND ignore_warnings = '{{ ignore_warnings }}'
;
```
</TabItem>
</Tabs>
