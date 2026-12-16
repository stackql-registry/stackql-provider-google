--- 
title: autokey_config
hide_title: false
hide_table_of_contents: false
keywords:
  - autokey_config
  - cloudkms
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the autokey_config resource in the google cloudkms service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>autokey_config</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="autokey_config" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudkms.autokey_config" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_get_autokey_config"
    values={[
        { label: 'folders_get_autokey_config', value: 'folders_get_autokey_config' },
        { label: 'get_autokey_config', value: 'get_autokey_config' }
    ]}
>
<TabItem value="folders_get_autokey_config">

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
    <td>Identifier. Name of the AutokeyConfig resource, e.g. `folders/&#123;FOLDER_NUMBER&#125;/autokeyConfig`, `projects/&#123;PROJECT_NUMBER&#125;/autokeyConfig`, or `projects/&#123;PROJECT_ID&#125;/autokeyConfig`.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. A checksum computed by the server based on the value of other fields. This may be sent on update requests to ensure that the client has an up-to-date value before proceeding. The request will be rejected with an ABORTED error on a mismatched etag.</td>
</tr>
<tr>
    <td><CopyableCode code="keyProject" /></td>
    <td><code>string</code></td>
    <td>Optional. Name of the key project, e.g. `projects/&#123;PROJECT_ID&#125;` or `projects/&#123;PROJECT_NUMBER&#125;`, where Cloud KMS Autokey will provision a new CryptoKey when a KeyHandle is created. On UpdateAutokeyConfig, the caller will require `cloudkms.cryptoKeys.setIamPolicy` permission on this key project. Once configured, for Cloud KMS Autokey to function properly, this key project must have the Cloud KMS API activated and the Cloud KMS Service Agent for this key project must be granted the `cloudkms.admin` role (or pertinent permissions). A request with an empty key project field will clear the configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="keyProjectResolutionMode" /></td>
    <td><code>string</code></td>
    <td>Optional. KeyProjectResolutionMode for the AutokeyConfig. Valid values are `DEDICATED_KEY_PROJECT`, `RESOURCE_PROJECT`, or `DISABLED`. (KEY_PROJECT_RESOLUTION_MODE_UNSPECIFIED, DEDICATED_KEY_PROJECT, RESOURCE_PROJECT, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state for the AutokeyConfig. (STATE_UNSPECIFIED, ACTIVE, KEY_PROJECT_DELETED, UNINITIALIZED, KEY_PROJECT_PERMISSION_DENIED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="get_autokey_config">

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
    <td>Identifier. Name of the AutokeyConfig resource, e.g. `folders/&#123;FOLDER_NUMBER&#125;/autokeyConfig`, `projects/&#123;PROJECT_NUMBER&#125;/autokeyConfig`, or `projects/&#123;PROJECT_ID&#125;/autokeyConfig`.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. A checksum computed by the server based on the value of other fields. This may be sent on update requests to ensure that the client has an up-to-date value before proceeding. The request will be rejected with an ABORTED error on a mismatched etag.</td>
</tr>
<tr>
    <td><CopyableCode code="keyProject" /></td>
    <td><code>string</code></td>
    <td>Optional. Name of the key project, e.g. `projects/&#123;PROJECT_ID&#125;` or `projects/&#123;PROJECT_NUMBER&#125;`, where Cloud KMS Autokey will provision a new CryptoKey when a KeyHandle is created. On UpdateAutokeyConfig, the caller will require `cloudkms.cryptoKeys.setIamPolicy` permission on this key project. Once configured, for Cloud KMS Autokey to function properly, this key project must have the Cloud KMS API activated and the Cloud KMS Service Agent for this key project must be granted the `cloudkms.admin` role (or pertinent permissions). A request with an empty key project field will clear the configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="keyProjectResolutionMode" /></td>
    <td><code>string</code></td>
    <td>Optional. KeyProjectResolutionMode for the AutokeyConfig. Valid values are `DEDICATED_KEY_PROJECT`, `RESOURCE_PROJECT`, or `DISABLED`. (KEY_PROJECT_RESOLUTION_MODE_UNSPECIFIED, DEDICATED_KEY_PROJECT, RESOURCE_PROJECT, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state for the AutokeyConfig. (STATE_UNSPECIFIED, ACTIVE, KEY_PROJECT_DELETED, UNINITIALIZED, KEY_PROJECT_PERMISSION_DENIED)</td>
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
    <td><a href="#folders_get_autokey_config"><CopyableCode code="folders_get_autokey_config" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td></td>
    <td>Returns the AutokeyConfig for a folder or project.</td>
</tr>
<tr>
    <td><a href="#get_autokey_config"><CopyableCode code="get_autokey_config" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns the AutokeyConfig for a folder or project.</td>
</tr>
<tr>
    <td><a href="#folders_update_autokey_config"><CopyableCode code="folders_update_autokey_config" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the AutokeyConfig for a folder or a project. The caller must have both `cloudkms.autokeyConfigs.update` permission on the parent folder and `cloudkms.cryptoKeys.setIamPolicy` permission on the provided key project. A KeyHandle creation in the folder's descendant projects will use this configuration to determine where to create the resulting CryptoKey.</td>
</tr>
<tr>
    <td><a href="#update_autokey_config"><CopyableCode code="update_autokey_config" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the AutokeyConfig for a folder or a project. The caller must have both `cloudkms.autokeyConfigs.update` permission on the parent folder and `cloudkms.cryptoKeys.setIamPolicy` permission on the provided key project. A KeyHandle creation in the folder's descendant projects will use this configuration to determine where to create the resulting CryptoKey.</td>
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
    defaultValue="folders_get_autokey_config"
    values={[
        { label: 'folders_get_autokey_config', value: 'folders_get_autokey_config' },
        { label: 'get_autokey_config', value: 'get_autokey_config' }
    ]}
>
<TabItem value="folders_get_autokey_config">

Returns the AutokeyConfig for a folder or project.

```sql
SELECT
name,
etag,
keyProject,
keyProjectResolutionMode,
state
FROM google.cloudkms.autokey_config
WHERE folders_id = '{{ folders_id }}' -- required
;
```
</TabItem>
<TabItem value="get_autokey_config">

Returns the AutokeyConfig for a folder or project.

```sql
SELECT
name,
etag,
keyProject,
keyProjectResolutionMode,
state
FROM google.cloudkms.autokey_config
WHERE projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="folders_update_autokey_config"
    values={[
        { label: 'folders_update_autokey_config', value: 'folders_update_autokey_config' },
        { label: 'update_autokey_config', value: 'update_autokey_config' }
    ]}
>
<TabItem value="folders_update_autokey_config">

Updates the AutokeyConfig for a folder or a project. The caller must have both `cloudkms.autokeyConfigs.update` permission on the parent folder and `cloudkms.cryptoKeys.setIamPolicy` permission on the provided key project. A KeyHandle creation in the folder's descendant projects will use this configuration to determine where to create the resulting CryptoKey.

```sql
UPDATE google.cloudkms.autokey_config
SET 
data__etag = '{{ etag }}',
data__keyProject = '{{ keyProject }}',
data__keyProjectResolutionMode = '{{ keyProjectResolutionMode }}',
data__name = '{{ name }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
etag,
keyProject,
keyProjectResolutionMode,
state;
```
</TabItem>
<TabItem value="update_autokey_config">

Updates the AutokeyConfig for a folder or a project. The caller must have both `cloudkms.autokeyConfigs.update` permission on the parent folder and `cloudkms.cryptoKeys.setIamPolicy` permission on the provided key project. A KeyHandle creation in the folder's descendant projects will use this configuration to determine where to create the resulting CryptoKey.

```sql
UPDATE google.cloudkms.autokey_config
SET 
data__etag = '{{ etag }}',
data__keyProject = '{{ keyProject }}',
data__keyProjectResolutionMode = '{{ keyProjectResolutionMode }}',
data__name = '{{ name }}'
WHERE 
projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
etag,
keyProject,
keyProjectResolutionMode,
state;
```
</TabItem>
</Tabs>
