--- 
title: access_levels
hide_title: false
hide_table_of_contents: false
keywords:
  - access_levels
  - accesscontextmanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the access_levels resource in the google accesscontextmanager service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>access_levels</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="access_levels" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.accesscontextmanager.access_levels" /></td></tr>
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
    <td>Identifier. Resource name for the `AccessLevel`. Format: `accessPolicies/&#123;access_policy&#125;/accessLevels/&#123;access_level&#125;`. The `access_level` component must begin with a letter, followed by alphanumeric characters or `_`. Its maximum length is 50 characters. After you create an `AccessLevel`, you cannot change its `name`.</td>
</tr>
<tr>
    <td><CopyableCode code="basic" /></td>
    <td><code>object</code></td>
    <td>A `BasicLevel` composed of `Conditions`. (id: BasicLevel)</td>
</tr>
<tr>
    <td><CopyableCode code="custom" /></td>
    <td><code>object</code></td>
    <td>A `CustomLevel` written in the Common Expression Language. (id: CustomLevel)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of the `AccessLevel` and its use. Does not affect behavior.</td>
</tr>
<tr>
    <td><CopyableCode code="title" /></td>
    <td><code>string</code></td>
    <td>Human-readable title. Must be unique within the policy.</td>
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
    <td>Identifier. Resource name for the `AccessLevel`. Format: `accessPolicies/&#123;access_policy&#125;/accessLevels/&#123;access_level&#125;`. The `access_level` component must begin with a letter, followed by alphanumeric characters or `_`. Its maximum length is 50 characters. After you create an `AccessLevel`, you cannot change its `name`.</td>
</tr>
<tr>
    <td><CopyableCode code="basic" /></td>
    <td><code>object</code></td>
    <td>A `BasicLevel` composed of `Conditions`. (id: BasicLevel)</td>
</tr>
<tr>
    <td><CopyableCode code="custom" /></td>
    <td><code>object</code></td>
    <td>A `CustomLevel` written in the Common Expression Language. (id: CustomLevel)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of the `AccessLevel` and its use. Does not affect behavior.</td>
</tr>
<tr>
    <td><CopyableCode code="title" /></td>
    <td><code>string</code></td>
    <td>Human-readable title. Must be unique within the policy.</td>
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
    <td><a href="#parameter-access_policies_id"><code>access_policies_id</code></a>, <a href="#parameter-access_levels_id"><code>access_levels_id</code></a></td>
    <td><a href="#parameter-access_level_format"><code>access_level_format</code></a></td>
    <td>Gets an access level based on the resource name.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-access_policies_id"><code>access_policies_id</code></a></td>
    <td><a href="#parameter-access_level_format"><code>access_level_format</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all access levels for an access policy.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-access_policies_id"><code>access_policies_id</code></a></td>
    <td></td>
    <td>Creates an access level. The long-running operation from this RPC has a successful status after the access level propagates to long-lasting storage. If access levels contain errors, an error response is returned for the first error encountered.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-access_policies_id"><code>access_policies_id</code></a>, <a href="#parameter-access_levels_id"><code>access_levels_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an access level. The long-running operation from this RPC has a successful status after the changes to the access level propagate to long-lasting storage. If access levels contain errors, an error response is returned for the first error encountered.</td>
</tr>
<tr>
    <td><a href="#replace_all"><CopyableCode code="replace_all" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-access_policies_id"><code>access_policies_id</code></a></td>
    <td></td>
    <td>Replaces all existing access levels in an access policy with the access levels provided. This is done atomically. The long-running operation from this RPC has a successful status after all replacements propagate to long-lasting storage. If the replacement contains errors, an error response is returned for the first error encountered. Upon error, the replacement is cancelled, and existing access levels are not affected. The `Operation.response` field contains `ReplaceAccessLevelsResponse`. Removing access levels contained in existing service perimeters results in an error.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-access_policies_id"><code>access_policies_id</code></a>, <a href="#parameter-access_levels_id"><code>access_levels_id</code></a></td>
    <td></td>
    <td>Deletes an access level based on the resource name. The long-running operation from this RPC has a successful status after the access level has been removed from long-lasting storage.</td>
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
<tr id="parameter-access_levels_id">
    <td><CopyableCode code="access_levels_id" /></td>
    <td><code>string</code></td>
    <td> (wire: accessLevelsId)</td>
</tr>
<tr id="parameter-access_policies_id">
    <td><CopyableCode code="access_policies_id" /></td>
    <td><code>string</code></td>
    <td> (wire: accessPoliciesId)</td>
</tr>
<tr id="parameter-access_level_format">
    <td><CopyableCode code="access_level_format" /></td>
    <td><code>string</code></td>
    <td> (wire: accessLevelFormat)</td>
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

Gets an access level based on the resource name.

```sql
SELECT
name,
basic,
custom,
description,
title
FROM google.accesscontextmanager.access_levels
WHERE access_policies_id = '{{ access_policies_id }}' -- required
AND access_levels_id = '{{ access_levels_id }}' -- required
AND access_level_format = '{{ access_level_format }}'
;
```
</TabItem>
<TabItem value="list">

Lists all access levels for an access policy.

```sql
SELECT
name,
basic,
custom,
description,
title
FROM google.accesscontextmanager.access_levels
WHERE access_policies_id = '{{ access_policies_id }}' -- required
AND access_level_format = '{{ access_level_format }}'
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

Creates an access level. The long-running operation from this RPC has a successful status after the access level propagates to long-lasting storage. If access levels contain errors, an error response is returned for the first error encountered.

```sql
INSERT INTO google.accesscontextmanager.access_levels (
data__basic,
data__custom,
data__description,
data__name,
data__title,
access_policies_id
)
SELECT 
'{{ basic }}',
'{{ custom }}',
'{{ description }}',
'{{ name }}',
'{{ title }}',
'{{ access_policies_id }}'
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
- name: access_levels
  props:
    - name: access_policies_id
      value: "{{ access_policies_id }}"
      description: Required parameter for the access_levels resource.
    - name: basic
      description: |
        A \`BasicLevel\` composed of \`Conditions\`.
      value:
        combiningFunction: "{{ combiningFunction }}"
        conditions:
          - devicePolicy:
              allowedDeviceManagementLevels:
                - "{{ allowedDeviceManagementLevels }}"
              allowedEncryptionStatuses:
                - "{{ allowedEncryptionStatuses }}"
              osConstraints:
                - minimumVersion: "{{ minimumVersion }}"
                  osType: "{{ osType }}"
                  requireVerifiedChromeOs: {{ requireVerifiedChromeOs }}
              requireAdminApproval: {{ requireAdminApproval }}
              requireCorpOwned: {{ requireCorpOwned }}
              requireScreenlock: {{ requireScreenlock }}
            ipSubnetworks: "{{ ipSubnetworks }}"
            members: "{{ members }}"
            negate: {{ negate }}
            regions: "{{ regions }}"
            requiredAccessLevels: "{{ requiredAccessLevels }}"
            vpcNetworkSources: "{{ vpcNetworkSources }}"
    - name: custom
      description: |
        A \`CustomLevel\` written in the Common Expression Language.
      value:
        expr:
          description: "{{ description }}"
          expression: "{{ expression }}"
          location: "{{ location }}"
          title: "{{ title }}"
    - name: description
      value: "{{ description }}"
      description: |
        Description of the \`AccessLevel\` and its use. Does not affect behavior.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Resource name for the \`AccessLevel\`. Format: \`accessPolicies/{access_policy}/accessLevels/{access_level}\`. The \`access_level\` component must begin with a letter, followed by alphanumeric characters or \`_\`. Its maximum length is 50 characters. After you create an \`AccessLevel\`, you cannot change its \`name\`.
    - name: title
      value: "{{ title }}"
      description: |
        Human-readable title. Must be unique within the policy.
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

Updates an access level. The long-running operation from this RPC has a successful status after the changes to the access level propagate to long-lasting storage. If access levels contain errors, an error response is returned for the first error encountered.

```sql
UPDATE google.accesscontextmanager.access_levels
SET 
data__basic = '{{ basic }}',
data__custom = '{{ custom }}',
data__description = '{{ description }}',
data__name = '{{ name }}',
data__title = '{{ title }}'
WHERE 
access_policies_id = '{{ access_policies_id }}' --required
AND access_levels_id = '{{ access_levels_id }}' --required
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


## `REPLACE` examples

<Tabs
    defaultValue="replace_all"
    values={[
        { label: 'replace_all', value: 'replace_all' }
    ]}
>
<TabItem value="replace_all">

Replaces all existing access levels in an access policy with the access levels provided. This is done atomically. The long-running operation from this RPC has a successful status after all replacements propagate to long-lasting storage. If the replacement contains errors, an error response is returned for the first error encountered. Upon error, the replacement is cancelled, and existing access levels are not affected. The `Operation.response` field contains `ReplaceAccessLevelsResponse`. Removing access levels contained in existing service perimeters results in an error.

```sql
REPLACE google.accesscontextmanager.access_levels
SET 
data__accessLevels = '{{ accessLevels }}',
data__etag = '{{ etag }}'
WHERE 
access_policies_id = '{{ access_policies_id }}' --required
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

Deletes an access level based on the resource name. The long-running operation from this RPC has a successful status after the access level has been removed from long-lasting storage.

```sql
DELETE FROM google.accesscontextmanager.access_levels
WHERE access_policies_id = '{{ access_policies_id }}' --required
AND access_levels_id = '{{ access_levels_id }}' --required
;
```
</TabItem>
</Tabs>
