--- 
title: settings
hide_title: false
hide_table_of_contents: false
keywords:
  - settings
  - observability
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the settings resource in the google observability service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>settings</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="settings" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.observability.settings" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_locations_get_settings"
    values={[
        { label: 'folders_locations_get_settings', value: 'folders_locations_get_settings' },
        { label: 'organizations_locations_get_settings', value: 'organizations_locations_get_settings' },
        { label: 'get_settings', value: 'get_settings' }
    ]}
>
<TabItem value="folders_locations_get_settings">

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
    <td>Identifier. The resource name of the settings.</td>
</tr>
<tr>
    <td><CopyableCode code="defaultStorageLocation" /></td>
    <td><code>string</code></td>
    <td>Optional. The location which should be used when any regional resources are provisioned by Google Cloud.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyName" /></td>
    <td><code>string</code></td>
    <td>Optional. The resource name for the configured Cloud KMS key. KMS key name format: "projects/[PROJECT_ID]/locations/[LOCATION]/keyRings/[KEYRING]/cryptoKeys/[KEY]" For example: `"projects/my-project/locations/us-central1/keyRings/my-ring/cryptoKeys/my-key"`</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccountId" /></td>
    <td><code>string</code></td>
    <td>Output only. The service account for the given resource container, such as project or folder. This will be used by Cloud Observability to perform actions in the container's project like access KMS keys or create Links. Always the same service account per resource container regardless of region.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_get_settings">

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
    <td>Identifier. The resource name of the settings.</td>
</tr>
<tr>
    <td><CopyableCode code="defaultStorageLocation" /></td>
    <td><code>string</code></td>
    <td>Optional. The location which should be used when any regional resources are provisioned by Google Cloud.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyName" /></td>
    <td><code>string</code></td>
    <td>Optional. The resource name for the configured Cloud KMS key. KMS key name format: "projects/[PROJECT_ID]/locations/[LOCATION]/keyRings/[KEYRING]/cryptoKeys/[KEY]" For example: `"projects/my-project/locations/us-central1/keyRings/my-ring/cryptoKeys/my-key"`</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccountId" /></td>
    <td><code>string</code></td>
    <td>Output only. The service account for the given resource container, such as project or folder. This will be used by Cloud Observability to perform actions in the container's project like access KMS keys or create Links. Always the same service account per resource container regardless of region.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="get_settings">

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
    <td>Identifier. The resource name of the settings.</td>
</tr>
<tr>
    <td><CopyableCode code="defaultStorageLocation" /></td>
    <td><code>string</code></td>
    <td>Optional. The location which should be used when any regional resources are provisioned by Google Cloud.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyName" /></td>
    <td><code>string</code></td>
    <td>Optional. The resource name for the configured Cloud KMS key. KMS key name format: "projects/[PROJECT_ID]/locations/[LOCATION]/keyRings/[KEYRING]/cryptoKeys/[KEY]" For example: `"projects/my-project/locations/us-central1/keyRings/my-ring/cryptoKeys/my-key"`</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccountId" /></td>
    <td><code>string</code></td>
    <td>Output only. The service account for the given resource container, such as project or folder. This will be used by Cloud Observability to perform actions in the container's project like access KMS keys or create Links. Always the same service account per resource container regardless of region.</td>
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
    <td><a href="#folders_locations_get_settings"><CopyableCode code="folders_locations_get_settings" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td></td>
    <td>Get Settings</td>
</tr>
<tr>
    <td><a href="#organizations_locations_get_settings"><CopyableCode code="organizations_locations_get_settings" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td></td>
    <td>Get Settings</td>
</tr>
<tr>
    <td><a href="#get_settings"><CopyableCode code="get_settings" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get Settings</td>
</tr>
<tr>
    <td><a href="#folders_locations_update_settings"><CopyableCode code="folders_locations_update_settings" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update Settings</td>
</tr>
<tr>
    <td><a href="#organizations_locations_update_settings"><CopyableCode code="organizations_locations_update_settings" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update Settings</td>
</tr>
<tr>
    <td><a href="#update_settings"><CopyableCode code="update_settings" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update Settings</td>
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
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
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
    defaultValue="folders_locations_get_settings"
    values={[
        { label: 'folders_locations_get_settings', value: 'folders_locations_get_settings' },
        { label: 'organizations_locations_get_settings', value: 'organizations_locations_get_settings' },
        { label: 'get_settings', value: 'get_settings' }
    ]}
>
<TabItem value="folders_locations_get_settings">

Get Settings

```sql
SELECT
name,
defaultStorageLocation,
kmsKeyName,
serviceAccountId
FROM google.observability.settings
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_get_settings">

Get Settings

```sql
SELECT
name,
defaultStorageLocation,
kmsKeyName,
serviceAccountId
FROM google.observability.settings
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
;
```
</TabItem>
<TabItem value="get_settings">

Get Settings

```sql
SELECT
name,
defaultStorageLocation,
kmsKeyName,
serviceAccountId
FROM google.observability.settings
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="folders_locations_update_settings"
    values={[
        { label: 'folders_locations_update_settings', value: 'folders_locations_update_settings' },
        { label: 'organizations_locations_update_settings', value: 'organizations_locations_update_settings' },
        { label: 'update_settings', value: 'update_settings' }
    ]}
>
<TabItem value="folders_locations_update_settings">

Update Settings

```sql
UPDATE google.observability.settings
SET 
data__defaultStorageLocation = '{{ defaultStorageLocation }}',
data__kmsKeyName = '{{ kmsKeyName }}',
data__name = '{{ name }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="organizations_locations_update_settings">

Update Settings

```sql
UPDATE google.observability.settings
SET 
data__defaultStorageLocation = '{{ defaultStorageLocation }}',
data__kmsKeyName = '{{ kmsKeyName }}',
data__name = '{{ name }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="update_settings">

Update Settings

```sql
UPDATE google.observability.settings
SET 
data__defaultStorageLocation = '{{ defaultStorageLocation }}',
data__kmsKeyName = '{{ kmsKeyName }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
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
