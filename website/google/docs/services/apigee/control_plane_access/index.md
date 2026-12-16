--- 
title: control_plane_access
hide_title: false
hide_table_of_contents: false
keywords:
  - control_plane_access
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the control_plane_access resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>control_plane_access</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="control_plane_access" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.control_plane_access" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_get_control_plane_access"
    values={[
        { label: 'organizations_get_control_plane_access', value: 'organizations_get_control_plane_access' }
    ]}
>
<TabItem value="organizations_get_control_plane_access">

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
    <td>Identifier. The resource name of the ControlPlaneAccess. Format: "organizations/&#123;org&#125;/controlPlaneAccess"</td>
</tr>
<tr>
    <td><CopyableCode code="analyticsPublisherIdentities" /></td>
    <td><code>array</code></td>
    <td>Optional. Array of service accounts authorized to publish analytics data to the control plane (for the Message Processor component).</td>
</tr>
<tr>
    <td><CopyableCode code="synchronizerIdentities" /></td>
    <td><code>array</code></td>
    <td>Optional. Array of service accounts to grant access to control plane resources (for the Synchronizer component). The service accounts must have **Apigee Synchronizer Manager** role. See also [Create service accounts](https://cloud.google.com/apigee/docs/hybrid/latest/sa-about#create-the-service-accounts).</td>
</tr>
<tr>
    <td><CopyableCode code="watcherIdentities" /></td>
    <td><code>array</code></td>
    <td>Optional. Service accounts granted access to control plane resources for the apigee-watcher component.</td>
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
    <td><a href="#organizations_get_control_plane_access"><CopyableCode code="organizations_get_control_plane_access" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td></td>
    <td>Lists the service accounts allowed to access Apigee control plane directly for limited functionality. **Note**: Available to Apigee hybrid only.</td>
</tr>
<tr>
    <td><a href="#organizations_update_control_plane_access"><CopyableCode code="organizations_update_control_plane_access" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the permissions required to allow Apigee runtime-plane components access to the control plane. Currently, the permissions required are to: 1. Allow runtime components to publish analytics data to the control plane. **Note**: Available to Apigee hybrid only.</td>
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
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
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
    defaultValue="organizations_get_control_plane_access"
    values={[
        { label: 'organizations_get_control_plane_access', value: 'organizations_get_control_plane_access' }
    ]}
>
<TabItem value="organizations_get_control_plane_access">

Lists the service accounts allowed to access Apigee control plane directly for limited functionality. **Note**: Available to Apigee hybrid only.

```sql
SELECT
name,
analyticsPublisherIdentities,
synchronizerIdentities,
watcherIdentities
FROM google.apigee.control_plane_access
WHERE organizations_id = '{{ organizations_id }}' -- required
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_update_control_plane_access"
    values={[
        { label: 'organizations_update_control_plane_access', value: 'organizations_update_control_plane_access' }
    ]}
>
<TabItem value="organizations_update_control_plane_access">

Updates the permissions required to allow Apigee runtime-plane components access to the control plane. Currently, the permissions required are to: 1. Allow runtime components to publish analytics data to the control plane. **Note**: Available to Apigee hybrid only.

```sql
UPDATE google.apigee.control_plane_access
SET 
data__analyticsPublisherIdentities = '{{ analyticsPublisherIdentities }}',
data__name = '{{ name }}',
data__synchronizerIdentities = '{{ synchronizerIdentities }}',
data__watcherIdentities = '{{ watcherIdentities }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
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
