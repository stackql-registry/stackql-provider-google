--- 
title: capability_configs
hide_title: false
hide_table_of_contents: false
keywords:
  - capability_configs
  - cloudresourcemanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the capability_configs resource in the google cloudresourcemanager service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>capability_configs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="capability_configs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudresourcemanager.capability_configs" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_capability_configs_get"
    values={[
        { label: 'folders_capability_configs_get', value: 'folders_capability_configs_get' },
        { label: 'get', value: 'get' },
        { label: 'organizations_capability_configs_get', value: 'organizations_capability_configs_get' },
        { label: 'folders_capability_configs_list', value: 'folders_capability_configs_list' },
        { label: 'list', value: 'list' },
        { label: 'organizations_capability_configs_list', value: 'organizations_capability_configs_list' }
    ]}
>
<TabItem value="folders_capability_configs_get">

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
    <td>Identifier. The unique resource name of the CapabilityConfig. Format: `organizations/&#123;organization&#125;/capabilityConfigs/&#123;capabilityConfig&#125;` or, `folders/&#123;folder&#125;/capabilityConfigs/&#123;capabilityConfig&#125;` or, `projects/&#123;project&#125;/capabilityConfigs/&#123;capabilityConfig&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="boundaries" /></td>
    <td><code>array</code></td>
    <td>Optional. The list of Boundaries associated with this CapabilityConfig. Format: `organizations/&#123;organization&#125;/boundaries/&#123;boundary&#125;` or, `folders/&#123;folder&#125;/boundaries/&#123;boundary&#125;` or, `projects/&#123;project&#125;/boundaries/&#123;boundary&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time of the CapabilityConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable non-unique display name of the CapabilityConfig. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, single-quote, double-quote, space, and exclamation point. Example: `My CapabilityConfig`</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="managementProject" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The Management Project associated with this CapabilityConfig. If not provided during creation, a management project will be automatically created. Cannot be modified after creation. Format: `projects/&#123;project_number&#125;` Example: `projects/123456789012`</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The lifecycle state of the CapabilityConfig. (STATE_UNSPECIFIED, ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="types" /></td>
    <td><code>array</code></td>
    <td>Required. The CapabilityConfig types.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time this CapabilityConfig was modified.</td>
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
    <td>Identifier. The unique resource name of the CapabilityConfig. Format: `organizations/&#123;organization&#125;/capabilityConfigs/&#123;capabilityConfig&#125;` or, `folders/&#123;folder&#125;/capabilityConfigs/&#123;capabilityConfig&#125;` or, `projects/&#123;project&#125;/capabilityConfigs/&#123;capabilityConfig&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="boundaries" /></td>
    <td><code>array</code></td>
    <td>Optional. The list of Boundaries associated with this CapabilityConfig. Format: `organizations/&#123;organization&#125;/boundaries/&#123;boundary&#125;` or, `folders/&#123;folder&#125;/boundaries/&#123;boundary&#125;` or, `projects/&#123;project&#125;/boundaries/&#123;boundary&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time of the CapabilityConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable non-unique display name of the CapabilityConfig. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, single-quote, double-quote, space, and exclamation point. Example: `My CapabilityConfig`</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="managementProject" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The Management Project associated with this CapabilityConfig. If not provided during creation, a management project will be automatically created. Cannot be modified after creation. Format: `projects/&#123;project_number&#125;` Example: `projects/123456789012`</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The lifecycle state of the CapabilityConfig. (STATE_UNSPECIFIED, ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="types" /></td>
    <td><code>array</code></td>
    <td>Required. The CapabilityConfig types.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time this CapabilityConfig was modified.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_capability_configs_get">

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
    <td>Identifier. The unique resource name of the CapabilityConfig. Format: `organizations/&#123;organization&#125;/capabilityConfigs/&#123;capabilityConfig&#125;` or, `folders/&#123;folder&#125;/capabilityConfigs/&#123;capabilityConfig&#125;` or, `projects/&#123;project&#125;/capabilityConfigs/&#123;capabilityConfig&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="boundaries" /></td>
    <td><code>array</code></td>
    <td>Optional. The list of Boundaries associated with this CapabilityConfig. Format: `organizations/&#123;organization&#125;/boundaries/&#123;boundary&#125;` or, `folders/&#123;folder&#125;/boundaries/&#123;boundary&#125;` or, `projects/&#123;project&#125;/boundaries/&#123;boundary&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time of the CapabilityConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable non-unique display name of the CapabilityConfig. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, single-quote, double-quote, space, and exclamation point. Example: `My CapabilityConfig`</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="managementProject" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The Management Project associated with this CapabilityConfig. If not provided during creation, a management project will be automatically created. Cannot be modified after creation. Format: `projects/&#123;project_number&#125;` Example: `projects/123456789012`</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The lifecycle state of the CapabilityConfig. (STATE_UNSPECIFIED, ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="types" /></td>
    <td><code>array</code></td>
    <td>Required. The CapabilityConfig types.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time this CapabilityConfig was modified.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_capability_configs_list">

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
    <td>Identifier. The unique resource name of the CapabilityConfig. Format: `organizations/&#123;organization&#125;/capabilityConfigs/&#123;capabilityConfig&#125;` or, `folders/&#123;folder&#125;/capabilityConfigs/&#123;capabilityConfig&#125;` or, `projects/&#123;project&#125;/capabilityConfigs/&#123;capabilityConfig&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="boundaries" /></td>
    <td><code>array</code></td>
    <td>Optional. The list of Boundaries associated with this CapabilityConfig. Format: `organizations/&#123;organization&#125;/boundaries/&#123;boundary&#125;` or, `folders/&#123;folder&#125;/boundaries/&#123;boundary&#125;` or, `projects/&#123;project&#125;/boundaries/&#123;boundary&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time of the CapabilityConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable non-unique display name of the CapabilityConfig. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, single-quote, double-quote, space, and exclamation point. Example: `My CapabilityConfig`</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="managementProject" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The Management Project associated with this CapabilityConfig. If not provided during creation, a management project will be automatically created. Cannot be modified after creation. Format: `projects/&#123;project_number&#125;` Example: `projects/123456789012`</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The lifecycle state of the CapabilityConfig. (STATE_UNSPECIFIED, ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="types" /></td>
    <td><code>array</code></td>
    <td>Required. The CapabilityConfig types.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time this CapabilityConfig was modified.</td>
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
    <td>Identifier. The unique resource name of the CapabilityConfig. Format: `organizations/&#123;organization&#125;/capabilityConfigs/&#123;capabilityConfig&#125;` or, `folders/&#123;folder&#125;/capabilityConfigs/&#123;capabilityConfig&#125;` or, `projects/&#123;project&#125;/capabilityConfigs/&#123;capabilityConfig&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="boundaries" /></td>
    <td><code>array</code></td>
    <td>Optional. The list of Boundaries associated with this CapabilityConfig. Format: `organizations/&#123;organization&#125;/boundaries/&#123;boundary&#125;` or, `folders/&#123;folder&#125;/boundaries/&#123;boundary&#125;` or, `projects/&#123;project&#125;/boundaries/&#123;boundary&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time of the CapabilityConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable non-unique display name of the CapabilityConfig. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, single-quote, double-quote, space, and exclamation point. Example: `My CapabilityConfig`</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="managementProject" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The Management Project associated with this CapabilityConfig. If not provided during creation, a management project will be automatically created. Cannot be modified after creation. Format: `projects/&#123;project_number&#125;` Example: `projects/123456789012`</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The lifecycle state of the CapabilityConfig. (STATE_UNSPECIFIED, ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="types" /></td>
    <td><code>array</code></td>
    <td>Required. The CapabilityConfig types.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time this CapabilityConfig was modified.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_capability_configs_list">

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
    <td>Identifier. The unique resource name of the CapabilityConfig. Format: `organizations/&#123;organization&#125;/capabilityConfigs/&#123;capabilityConfig&#125;` or, `folders/&#123;folder&#125;/capabilityConfigs/&#123;capabilityConfig&#125;` or, `projects/&#123;project&#125;/capabilityConfigs/&#123;capabilityConfig&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="boundaries" /></td>
    <td><code>array</code></td>
    <td>Optional. The list of Boundaries associated with this CapabilityConfig. Format: `organizations/&#123;organization&#125;/boundaries/&#123;boundary&#125;` or, `folders/&#123;folder&#125;/boundaries/&#123;boundary&#125;` or, `projects/&#123;project&#125;/boundaries/&#123;boundary&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation time of the CapabilityConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable non-unique display name of the CapabilityConfig. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, single-quote, double-quote, space, and exclamation point. Example: `My CapabilityConfig`</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="managementProject" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The Management Project associated with this CapabilityConfig. If not provided during creation, a management project will be automatically created. Cannot be modified after creation. Format: `projects/&#123;project_number&#125;` Example: `projects/123456789012`</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The lifecycle state of the CapabilityConfig. (STATE_UNSPECIFIED, ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="types" /></td>
    <td><code>array</code></td>
    <td>Required. The CapabilityConfig types.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time this CapabilityConfig was modified.</td>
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
    <td><a href="#folders_capability_configs_get"><CopyableCode code="folders_capability_configs_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-capability_configs_id"><code>capability_configs_id</code></a></td>
    <td></td>
    <td>Retrieves the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`).</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-capability_configs_id"><code>capability_configs_id</code></a></td>
    <td></td>
    <td>Retrieves the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`).</td>
</tr>
<tr>
    <td><a href="#organizations_capability_configs_get"><CopyableCode code="organizations_capability_configs_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-capability_configs_id"><code>capability_configs_id</code></a></td>
    <td></td>
    <td>Retrieves the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`).</td>
</tr>
<tr>
    <td><a href="#folders_capability_configs_list"><CopyableCode code="folders_capability_configs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists CapabilityConfigs that are direct children of the specified organization, folder or project resource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists CapabilityConfigs that are direct children of the specified organization, folder or project resource.</td>
</tr>
<tr>
    <td><a href="#organizations_capability_configs_list"><CopyableCode code="organizations_capability_configs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists CapabilityConfigs that are direct children of the specified organization, folder or project resource.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-capability_config_id"><code>capability_config_id</code></a></td>
    <td>Creates a CapabilityConfig under a parent Organization, Folder or Project. Creating a CapabilityConfig triggers the creation of a Management Project if one is not supplied.</td>
</tr>
<tr>
    <td><a href="#folders_capability_configs_create"><CopyableCode code="folders_capability_configs_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-capability_config_id"><code>capability_config_id</code></a></td>
    <td>Creates a CapabilityConfig under a parent Organization, Folder or Project. Creating a CapabilityConfig triggers the creation of a Management Project if one is not supplied.</td>
</tr>
<tr>
    <td><a href="#organizations_capability_configs_create"><CopyableCode code="organizations_capability_configs_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-capability_config_id"><code>capability_config_id</code></a></td>
    <td>Creates a CapabilityConfig under a parent Organization, Folder or Project. Creating a CapabilityConfig triggers the creation of a Management Project if one is not supplied.</td>
</tr>
<tr>
    <td><a href="#folders_capability_configs_patch"><CopyableCode code="folders_capability_configs_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-capability_configs_id"><code>capability_configs_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the `display_name`, `types` and `boundaries` of the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`).</td>
</tr>
<tr>
    <td><a href="#organizations_capability_configs_patch"><CopyableCode code="organizations_capability_configs_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-capability_configs_id"><code>capability_configs_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the `display_name`, `types` and `boundaries` of the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`).</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-capability_configs_id"><code>capability_configs_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the `display_name`, `types` and `boundaries` of the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`).</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-capability_configs_id"><code>capability_configs_id</code></a></td>
    <td></td>
    <td>Deletes the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`).</td>
</tr>
<tr>
    <td><a href="#folders_capability_configs_delete"><CopyableCode code="folders_capability_configs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-capability_configs_id"><code>capability_configs_id</code></a></td>
    <td></td>
    <td>Deletes the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`).</td>
</tr>
<tr>
    <td><a href="#organizations_capability_configs_delete"><CopyableCode code="organizations_capability_configs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-capability_configs_id"><code>capability_configs_id</code></a></td>
    <td></td>
    <td>Deletes the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`).</td>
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
<tr id="parameter-capability_configs_id">
    <td><CopyableCode code="capability_configs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: capabilityConfigsId)</td>
</tr>
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-capability_config_id">
    <td><CopyableCode code="capability_config_id" /></td>
    <td><code>string</code></td>
    <td> (wire: capabilityConfigId)</td>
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
    defaultValue="folders_capability_configs_get"
    values={[
        { label: 'folders_capability_configs_get', value: 'folders_capability_configs_get' },
        { label: 'get', value: 'get' },
        { label: 'organizations_capability_configs_get', value: 'organizations_capability_configs_get' },
        { label: 'folders_capability_configs_list', value: 'folders_capability_configs_list' },
        { label: 'list', value: 'list' },
        { label: 'organizations_capability_configs_list', value: 'organizations_capability_configs_list' }
    ]}
>
<TabItem value="folders_capability_configs_get">

Retrieves the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`).

```sql
SELECT
name,
boundaries,
createTime,
displayName,
etag,
managementProject,
state,
types,
updateTime
FROM google.cloudresourcemanager.capability_configs
WHERE folders_id = '{{ folders_id }}' -- required
AND capability_configs_id = '{{ capability_configs_id }}' -- required
;
```
</TabItem>
<TabItem value="get">

Retrieves the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`).

```sql
SELECT
name,
boundaries,
createTime,
displayName,
etag,
managementProject,
state,
types,
updateTime
FROM google.cloudresourcemanager.capability_configs
WHERE projects_id = '{{ projects_id }}' -- required
AND capability_configs_id = '{{ capability_configs_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_capability_configs_get">

Retrieves the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`).

```sql
SELECT
name,
boundaries,
createTime,
displayName,
etag,
managementProject,
state,
types,
updateTime
FROM google.cloudresourcemanager.capability_configs
WHERE organizations_id = '{{ organizations_id }}' -- required
AND capability_configs_id = '{{ capability_configs_id }}' -- required
;
```
</TabItem>
<TabItem value="folders_capability_configs_list">

Lists CapabilityConfigs that are direct children of the specified organization, folder or project resource.

```sql
SELECT
name,
boundaries,
createTime,
displayName,
etag,
managementProject,
state,
types,
updateTime
FROM google.cloudresourcemanager.capability_configs
WHERE folders_id = '{{ folders_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="list">

Lists CapabilityConfigs that are direct children of the specified organization, folder or project resource.

```sql
SELECT
name,
boundaries,
createTime,
displayName,
etag,
managementProject,
state,
types,
updateTime
FROM google.cloudresourcemanager.capability_configs
WHERE projects_id = '{{ projects_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_capability_configs_list">

Lists CapabilityConfigs that are direct children of the specified organization, folder or project resource.

```sql
SELECT
name,
boundaries,
createTime,
displayName,
etag,
managementProject,
state,
types,
updateTime
FROM google.cloudresourcemanager.capability_configs
WHERE organizations_id = '{{ organizations_id }}' -- required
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
        { label: 'folders_capability_configs_create', value: 'folders_capability_configs_create' },
        { label: 'organizations_capability_configs_create', value: 'organizations_capability_configs_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a CapabilityConfig under a parent Organization, Folder or Project. Creating a CapabilityConfig triggers the creation of a Management Project if one is not supplied.

```sql
INSERT INTO google.cloudresourcemanager.capability_configs (
data__boundaries,
data__displayName,
data__etag,
data__managementProject,
data__name,
data__types,
projects_id,
capability_config_id
)
SELECT 
'{{ boundaries }}',
'{{ displayName }}',
'{{ etag }}',
'{{ managementProject }}',
'{{ name }}',
'{{ types }}',
'{{ projects_id }}',
'{{ capability_config_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="folders_capability_configs_create">

Creates a CapabilityConfig under a parent Organization, Folder or Project. Creating a CapabilityConfig triggers the creation of a Management Project if one is not supplied.

```sql
INSERT INTO google.cloudresourcemanager.capability_configs (
data__boundaries,
data__displayName,
data__etag,
data__managementProject,
data__name,
data__types,
folders_id,
capability_config_id
)
SELECT 
'{{ boundaries }}',
'{{ displayName }}',
'{{ etag }}',
'{{ managementProject }}',
'{{ name }}',
'{{ types }}',
'{{ folders_id }}',
'{{ capability_config_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="organizations_capability_configs_create">

Creates a CapabilityConfig under a parent Organization, Folder or Project. Creating a CapabilityConfig triggers the creation of a Management Project if one is not supplied.

```sql
INSERT INTO google.cloudresourcemanager.capability_configs (
data__boundaries,
data__displayName,
data__etag,
data__managementProject,
data__name,
data__types,
organizations_id,
capability_config_id
)
SELECT 
'{{ boundaries }}',
'{{ displayName }}',
'{{ etag }}',
'{{ managementProject }}',
'{{ name }}',
'{{ types }}',
'{{ organizations_id }}',
'{{ capability_config_id }}'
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
- name: capability_configs
  props:
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the capability_configs resource.
    - name: folders_id
      value: "{{ folders_id }}"
      description: Required parameter for the capability_configs resource.
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the capability_configs resource.
    - name: boundaries
      value:
        - "{{ boundaries }}"
      description: |
        Optional. The list of Boundaries associated with this CapabilityConfig. Format: \`organizations/{organization}/boundaries/{boundary}\` or, \`folders/{folder}/boundaries/{boundary}\` or, \`projects/{project}/boundaries/{boundary}\`
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. Human-readable non-unique display name of the CapabilityConfig. When present it must be between 4 to 30 characters. Allowed characters are: lowercase and uppercase letters, numbers, hyphen, single-quote, double-quote, space, and exclamation point. Example: \`My CapabilityConfig\`
    - name: etag
      value: "{{ etag }}"
      description: |
        This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.
    - name: managementProject
      value: "{{ managementProject }}"
      description: |
        Optional. Immutable. The Management Project associated with this CapabilityConfig. If not provided during creation, a management project will be automatically created. Cannot be modified after creation. Format: \`projects/{project_number}\` Example: \`projects/123456789012\`
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The unique resource name of the CapabilityConfig. Format: \`organizations/{organization}/capabilityConfigs/{capabilityConfig}\` or, \`folders/{folder}/capabilityConfigs/{capabilityConfig}\` or, \`projects/{project}/capabilityConfigs/{capabilityConfig}\`
    - name: types
      value:
        - "{{ types }}"
      description: |
        Required. The CapabilityConfig types.
    - name: capability_config_id
      value: "{{ capability_config_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="folders_capability_configs_patch"
    values={[
        { label: 'folders_capability_configs_patch', value: 'folders_capability_configs_patch' },
        { label: 'organizations_capability_configs_patch', value: 'organizations_capability_configs_patch' },
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="folders_capability_configs_patch">

Updates the `display_name`, `types` and `boundaries` of the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`).

```sql
UPDATE google.cloudresourcemanager.capability_configs
SET 
data__boundaries = '{{ boundaries }}',
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}',
data__managementProject = '{{ managementProject }}',
data__name = '{{ name }}',
data__types = '{{ types }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND capability_configs_id = '{{ capability_configs_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="organizations_capability_configs_patch">

Updates the `display_name`, `types` and `boundaries` of the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`).

```sql
UPDATE google.cloudresourcemanager.capability_configs
SET 
data__boundaries = '{{ boundaries }}',
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}',
data__managementProject = '{{ managementProject }}',
data__name = '{{ name }}',
data__types = '{{ types }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND capability_configs_id = '{{ capability_configs_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="patch">

Updates the `display_name`, `types` and `boundaries` of the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`).

```sql
UPDATE google.cloudresourcemanager.capability_configs
SET 
data__boundaries = '{{ boundaries }}',
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}',
data__managementProject = '{{ managementProject }}',
data__name = '{{ name }}',
data__types = '{{ types }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND capability_configs_id = '{{ capability_configs_id }}' --required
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
        { label: 'delete', value: 'delete' },
        { label: 'folders_capability_configs_delete', value: 'folders_capability_configs_delete' },
        { label: 'organizations_capability_configs_delete', value: 'organizations_capability_configs_delete' }
    ]}
>
<TabItem value="delete">

Deletes the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`).

```sql
DELETE FROM google.cloudresourcemanager.capability_configs
WHERE projects_id = '{{ projects_id }}' --required
AND capability_configs_id = '{{ capability_configs_id }}' --required
;
```
</TabItem>
<TabItem value="folders_capability_configs_delete">

Deletes the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`).

```sql
DELETE FROM google.cloudresourcemanager.capability_configs
WHERE folders_id = '{{ folders_id }}' --required
AND capability_configs_id = '{{ capability_configs_id }}' --required
;
```
</TabItem>
<TabItem value="organizations_capability_configs_delete">

Deletes the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`).

```sql
DELETE FROM google.cloudresourcemanager.capability_configs
WHERE organizations_id = '{{ organizations_id }}' --required
AND capability_configs_id = '{{ capability_configs_id }}' --required
;
```
</TabItem>
</Tabs>
