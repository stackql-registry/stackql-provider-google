--- 
title: user_stores
hide_title: false
hide_table_of_contents: false
keywords:
  - user_stores
  - discoveryengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the user_stores resource in the google discoveryengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>user_stores</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="user_stores" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.discoveryengine.user_stores" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_user_stores_get"
    values={[
        { label: 'projects_locations_user_stores_get', value: 'projects_locations_user_stores_get' }
    ]}
>
<TabItem value="projects_locations_user_stores_get">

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
    <td>Immutable. The full resource name of the User Store, in the format of `projects/&#123;project&#125;/locations/&#123;location&#125;/userStores/&#123;user_store&#125;`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="defaultLicenseConfig" /></td>
    <td><code>string</code></td>
    <td>Optional. The default subscription LicenseConfig for the UserStore, if UserStore.enable_license_auto_register is true, new users will automatically register under the default subscription. If default LicenseConfig doesn't have remaining license seats left, new users will not be assigned with license and will be blocked for Vertex AI Search features. This is used if `license_assignment_tier_rules` is not configured.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The display name of the User Store.</td>
</tr>
<tr>
    <td><CopyableCode code="enableExpiredLicenseAutoUpdate" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether to enable license auto update for users in this User Store. If true, users with expired licenses will automatically be updated to use the default license config as long as the default license config has seats left.</td>
</tr>
<tr>
    <td><CopyableCode code="enableLicenseAutoRegister" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether to enable license auto register for users in this User Store. If true, new users will automatically register under the default license config as long as the default license config has seats left.</td>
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
    <td><a href="#projects_locations_user_stores_get"><CopyableCode code="projects_locations_user_stores_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-user_stores_id"><code>user_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the User Store.</td>
</tr>
<tr>
    <td><a href="#projects_locations_user_stores_batch_update_user_licenses"><CopyableCode code="projects_locations_user_stores_batch_update_user_licenses" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-user_stores_id"><code>user_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates the User License. This method is used for batch assign/unassign licenses to users.</td>
</tr>
<tr>
    <td><a href="#projects_locations_user_stores_patch"><CopyableCode code="projects_locations_user_stores_patch" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-userStoresId"><code>userStoresId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-updateMask"><code>updateMask</code></a></td>
    <td>Updates the User Store.</td>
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
<tr id="parameter-userStoresId">
    <td><CopyableCode code="userStoresId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-user_stores_id">
    <td><CopyableCode code="user_stores_id" /></td>
    <td><code>string</code></td>
    <td> (wire: userStoresId)</td>
</tr>
<tr id="parameter-updateMask">
    <td><CopyableCode code="updateMask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_user_stores_get"
    values={[
        { label: 'projects_locations_user_stores_get', value: 'projects_locations_user_stores_get' }
    ]}
>
<TabItem value="projects_locations_user_stores_get">

Gets the User Store.

```sql
SELECT
name,
defaultLicenseConfig,
displayName,
enableExpiredLicenseAutoUpdate,
enableLicenseAutoRegister
FROM google.discoveryengine.user_stores
WHERE locations_id = '{{ locations_id }}' -- required
AND user_stores_id = '{{ user_stores_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_user_stores_batch_update_user_licenses"
    values={[
        { label: 'projects_locations_user_stores_batch_update_user_licenses', value: 'projects_locations_user_stores_batch_update_user_licenses' }
    ]}
>
<TabItem value="projects_locations_user_stores_batch_update_user_licenses">

Updates the User License. This method is used for batch assign/unassign licenses to users.

```sql
UPDATE google.discoveryengine.user_stores
SET 
data__deleteUnassignedUserLicenses = {{ deleteUnassignedUserLicenses }},
data__inlineSource = '{{ inlineSource }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND user_stores_id = '{{ user_stores_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_user_stores_patch"
    values={[
        { label: 'projects_locations_user_stores_patch', value: 'projects_locations_user_stores_patch' }
    ]}
>
<TabItem value="projects_locations_user_stores_patch">

Updates the User Store.

```sql
EXEC google.discoveryengine.user_stores.projects_locations_user_stores_patch 
@locationsId='{{ locationsId }}' --required, 
@userStoresId='{{ userStoresId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@updateMask='{{ updateMask }}' 
@@json=
'{
"defaultLicenseConfig": "{{ defaultLicenseConfig }}", 
"displayName": "{{ displayName }}", 
"enableExpiredLicenseAutoUpdate": {{ enableExpiredLicenseAutoUpdate }}, 
"enableLicenseAutoRegister": {{ enableLicenseAutoRegister }}, 
"name": "{{ name }}"
}'
;
```
</TabItem>
</Tabs>
