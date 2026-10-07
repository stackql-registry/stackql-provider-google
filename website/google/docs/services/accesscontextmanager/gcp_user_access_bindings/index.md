--- 
title: gcp_user_access_bindings
hide_title: false
hide_table_of_contents: false
keywords:
  - gcp_user_access_bindings
  - accesscontextmanager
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

Creates, updates, deletes, gets or lists a <code>gcp_user_access_bindings</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="gcp_user_access_bindings" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.accesscontextmanager.gcp_user_access_bindings" /></td></tr>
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
    <td>Immutable. Assigned by the server during creation. The last segment has an arbitrary length and has only URI unreserved characters (as defined by [RFC 3986 Section 2.3](https://tools.ietf.org/html/rfc3986#section-2.3)). Should not be specified by the client during creation. Example: "organizations/256/gcpUserAccessBindings/b3-BhcX_Ud5N"</td>
</tr>
<tr>
    <td><CopyableCode code="accessLevels" /></td>
    <td><code>array</code></td>
    <td>Optional. Access level that a user must have to be granted access. Only one access level is supported, not multiple. This repeated field must have exactly one element. Example: "accessPolicies/9522/accessLevels/device_trusted"</td>
</tr>
<tr>
    <td><CopyableCode code="dryRunAccessLevels" /></td>
    <td><code>array</code></td>
    <td>Optional. Dry run access level that will be evaluated but will not be enforced. The access denial based on dry run policy will be logged. Only one access level is supported, not multiple. This list must have exactly one element. Example: "accessPolicies/9522/accessLevels/device_trusted"</td>
</tr>
<tr>
    <td><CopyableCode code="groupKey" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. Google Group id whose users are subject to this binding's restrictions. See "id" in the [Google Workspace Directory API's Group Resource] (https://developers.google.com/admin-sdk/directory/v1/reference/groups#resource). If a group's email address/alias is changed, this resource will continue to point at the changed group. This field does not accept group email addresses or aliases. Example: "01d520gv4vjcrht"</td>
</tr>
<tr>
    <td><CopyableCode code="principal" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. The principal that is subject to the access policies in this policy binding. (id: Principal)</td>
</tr>
<tr>
    <td><CopyableCode code="restrictedClientApplications" /></td>
    <td><code>array</code></td>
    <td>Optional. Deprecated: Use `scoped_access_settings` instead. A list of applications that are subject to this binding's restrictions. If the list is empty, the binding restrictions will universally apply to all applications.</td>
</tr>
<tr>
    <td><CopyableCode code="scopedAccessSettings" /></td>
    <td><code>array</code></td>
    <td>Optional. A list of scoped access settings that set this binding's restrictions on a subset of applications. This field cannot be set if restricted_client_applications is set.</td>
</tr>
<tr>
    <td><CopyableCode code="sessionSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. The Google Cloud session length (GCSL) policy for the group key. (id: SessionSettings)</td>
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
    <td>Immutable. Assigned by the server during creation. The last segment has an arbitrary length and has only URI unreserved characters (as defined by [RFC 3986 Section 2.3](https://tools.ietf.org/html/rfc3986#section-2.3)). Should not be specified by the client during creation. Example: "organizations/256/gcpUserAccessBindings/b3-BhcX_Ud5N"</td>
</tr>
<tr>
    <td><CopyableCode code="accessLevels" /></td>
    <td><code>array</code></td>
    <td>Optional. Access level that a user must have to be granted access. Only one access level is supported, not multiple. This repeated field must have exactly one element. Example: "accessPolicies/9522/accessLevels/device_trusted"</td>
</tr>
<tr>
    <td><CopyableCode code="dryRunAccessLevels" /></td>
    <td><code>array</code></td>
    <td>Optional. Dry run access level that will be evaluated but will not be enforced. The access denial based on dry run policy will be logged. Only one access level is supported, not multiple. This list must have exactly one element. Example: "accessPolicies/9522/accessLevels/device_trusted"</td>
</tr>
<tr>
    <td><CopyableCode code="groupKey" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. Google Group id whose users are subject to this binding's restrictions. See "id" in the [Google Workspace Directory API's Group Resource] (https://developers.google.com/admin-sdk/directory/v1/reference/groups#resource). If a group's email address/alias is changed, this resource will continue to point at the changed group. This field does not accept group email addresses or aliases. Example: "01d520gv4vjcrht"</td>
</tr>
<tr>
    <td><CopyableCode code="principal" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. The principal that is subject to the access policies in this policy binding. (id: Principal)</td>
</tr>
<tr>
    <td><CopyableCode code="restrictedClientApplications" /></td>
    <td><code>array</code></td>
    <td>Optional. Deprecated: Use `scoped_access_settings` instead. A list of applications that are subject to this binding's restrictions. If the list is empty, the binding restrictions will universally apply to all applications.</td>
</tr>
<tr>
    <td><CopyableCode code="scopedAccessSettings" /></td>
    <td><code>array</code></td>
    <td>Optional. A list of scoped access settings that set this binding's restrictions on a subset of applications. This field cannot be set if restricted_client_applications is set.</td>
</tr>
<tr>
    <td><CopyableCode code="sessionSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. The Google Cloud session length (GCSL) policy for the group key. (id: SessionSettings)</td>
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
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-gcp_user_access_bindings_id"><code>gcp_user_access_bindings_id</code></a></td>
    <td></td>
    <td>Gets the GcpUserAccessBinding with the given name.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all GcpUserAccessBindings for a Google Cloud organization.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td></td>
    <td>Creates a GcpUserAccessBinding. If the client specifies a name, the server ignores it. Fails if a resource already exists with the same group_key. Completion of this long-running operation does not necessarily signify that the new binding is deployed onto all affected users, which may take more time.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-gcp_user_access_bindings_id"><code>gcp_user_access_bindings_id</code></a></td>
    <td><a href="#parameter-append"><code>append</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a GcpUserAccessBinding. Completion of this long-running operation does not necessarily signify that the changed binding is deployed onto all affected users, which may take more time.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-gcp_user_access_bindings_id"><code>gcp_user_access_bindings_id</code></a></td>
    <td></td>
    <td>Deletes a GcpUserAccessBinding. Completion of this long-running operation does not necessarily signify that the binding deletion is deployed onto all affected users, which may take more time.</td>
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
<tr id="parameter-gcp_user_access_bindings_id">
    <td><CopyableCode code="gcp_user_access_bindings_id" /></td>
    <td><code>string</code></td>
    <td> (wire: gcpUserAccessBindingsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-append">
    <td><CopyableCode code="append" /></td>
    <td><code>boolean</code></td>
    <td></td>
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

Gets the GcpUserAccessBinding with the given name.

```sql
SELECT
name,
accessLevels,
dryRunAccessLevels,
groupKey,
principal,
restrictedClientApplications,
scopedAccessSettings,
sessionSettings
FROM google.accesscontextmanager.gcp_user_access_bindings
WHERE organizations_id = '{{ organizations_id }}' -- required
AND gcp_user_access_bindings_id = '{{ gcp_user_access_bindings_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all GcpUserAccessBindings for a Google Cloud organization.

```sql
SELECT
name,
accessLevels,
dryRunAccessLevels,
groupKey,
principal,
restrictedClientApplications,
scopedAccessSettings,
sessionSettings
FROM google.accesscontextmanager.gcp_user_access_bindings
WHERE organizations_id = '{{ organizations_id }}' -- required
AND filter = '{{ filter }}'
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

Creates a GcpUserAccessBinding. If the client specifies a name, the server ignores it. Fails if a resource already exists with the same group_key. Completion of this long-running operation does not necessarily signify that the new binding is deployed onto all affected users, which may take more time.

```sql
INSERT INTO google.accesscontextmanager.gcp_user_access_bindings (
data__accessLevels,
data__dryRunAccessLevels,
data__groupKey,
data__name,
data__principal,
data__restrictedClientApplications,
data__scopedAccessSettings,
data__sessionSettings,
organizations_id
)
SELECT 
'{{ accessLevels }}',
'{{ dryRunAccessLevels }}',
'{{ groupKey }}',
'{{ name }}',
'{{ principal }}',
'{{ restrictedClientApplications }}',
'{{ scopedAccessSettings }}',
'{{ sessionSettings }}',
'{{ organizations_id }}'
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
- name: gcp_user_access_bindings
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the gcp_user_access_bindings resource.
    - name: accessLevels
      value:
        - "{{ accessLevels }}"
      description: |
        Optional. Access level that a user must have to be granted access. Only one access level is supported, not multiple. This repeated field must have exactly one element. Example: "accessPolicies/9522/accessLevels/device_trusted"
    - name: dryRunAccessLevels
      value:
        - "{{ dryRunAccessLevels }}"
      description: |
        Optional. Dry run access level that will be evaluated but will not be enforced. The access denial based on dry run policy will be logged. Only one access level is supported, not multiple. This list must have exactly one element. Example: "accessPolicies/9522/accessLevels/device_trusted"
    - name: groupKey
      value: "{{ groupKey }}"
      description: |
        Optional. Immutable. Google Group id whose users are subject to this binding's restrictions. See "id" in the [Google Workspace Directory API's Group Resource] (https://developers.google.com/admin-sdk/directory/v1/reference/groups#resource). If a group's email address/alias is changed, this resource will continue to point at the changed group. This field does not accept group email addresses or aliases. Example: "01d520gv4vjcrht"
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Assigned by the server during creation. The last segment has an arbitrary length and has only URI unreserved characters (as defined by [RFC 3986 Section 2.3](https://tools.ietf.org/html/rfc3986#section-2.3)). Should not be specified by the client during creation. Example: "organizations/256/gcpUserAccessBindings/b3-BhcX_Ud5N"
    - name: principal
      description: |
        Optional. Immutable. The principal that is subject to the access policies in this policy binding.
      value:
        federatedPrincipal: "{{ federatedPrincipal }}"
        serviceAccount: "{{ serviceAccount }}"
        serviceAccountProjectNumber: "{{ serviceAccountProjectNumber }}"
    - name: restrictedClientApplications
      description: |
        Optional. Deprecated: Use \`scoped_access_settings\` instead. A list of applications that are subject to this binding's restrictions. If the list is empty, the binding restrictions will universally apply to all applications.
      value:
        - clientId: "{{ clientId }}"
          name: "{{ name }}"
    - name: scopedAccessSettings
      description: |
        Optional. A list of scoped access settings that set this binding's restrictions on a subset of applications. This field cannot be set if restricted_client_applications is set.
      value:
        - activeSettings:
            accessLevels:
              - "{{ accessLevels }}"
            sessionSettings:
              maxInactivity: "{{ maxInactivity }}"
              sessionLength: "{{ sessionLength }}"
              sessionLengthEnabled: {{ sessionLengthEnabled }}
              sessionReauthMethod: "{{ sessionReauthMethod }}"
              useOidcMaxAge: {{ useOidcMaxAge }}
          dryRunSettings:
            accessLevels:
              - "{{ accessLevels }}"
            sessionSettings:
              maxInactivity: "{{ maxInactivity }}"
              sessionLength: "{{ sessionLength }}"
              sessionLengthEnabled: {{ sessionLengthEnabled }}
              sessionReauthMethod: "{{ sessionReauthMethod }}"
              useOidcMaxAge: {{ useOidcMaxAge }}
          scope:
            clientScope:
              restrictedClientApplication:
                clientId: "{{ clientId }}"
                name: "{{ name }}"
              restrictedProject:
                name: "{{ name }}"
    - name: sessionSettings
      description: |
        Optional. The Google Cloud session length (GCSL) policy for the group key.
      value:
        maxInactivity: "{{ maxInactivity }}"
        sessionLength: "{{ sessionLength }}"
        sessionLengthEnabled: {{ sessionLengthEnabled }}
        sessionReauthMethod: "{{ sessionReauthMethod }}"
        useOidcMaxAge: {{ useOidcMaxAge }}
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

Updates a GcpUserAccessBinding. Completion of this long-running operation does not necessarily signify that the changed binding is deployed onto all affected users, which may take more time.

```sql
UPDATE google.accesscontextmanager.gcp_user_access_bindings
SET 
data__accessLevels = '{{ accessLevels }}',
data__dryRunAccessLevels = '{{ dryRunAccessLevels }}',
data__groupKey = '{{ groupKey }}',
data__name = '{{ name }}',
data__principal = '{{ principal }}',
data__restrictedClientApplications = '{{ restrictedClientApplications }}',
data__scopedAccessSettings = '{{ scopedAccessSettings }}',
data__sessionSettings = '{{ sessionSettings }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND gcp_user_access_bindings_id = '{{ gcp_user_access_bindings_id }}' --required
AND append = {{ append}}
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

Deletes a GcpUserAccessBinding. Completion of this long-running operation does not necessarily signify that the binding deletion is deployed onto all affected users, which may take more time.

```sql
DELETE FROM google.accesscontextmanager.gcp_user_access_bindings
WHERE organizations_id = '{{ organizations_id }}' --required
AND gcp_user_access_bindings_id = '{{ gcp_user_access_bindings_id }}' --required
;
```
</TabItem>
</Tabs>
