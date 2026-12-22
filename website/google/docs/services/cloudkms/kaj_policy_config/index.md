--- 
title: kaj_policy_config
hide_title: false
hide_table_of_contents: false
keywords:
  - kaj_policy_config
  - cloudkms
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the kaj_policy_config resource in the google cloudkms service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>kaj_policy_config</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="kaj_policy_config" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudkms.kaj_policy_config" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_get_kaj_policy_config"
    values={[
        { label: 'folders_get_kaj_policy_config', value: 'folders_get_kaj_policy_config' },
        { label: 'organizations_get_kaj_policy_config', value: 'organizations_get_kaj_policy_config' },
        { label: 'get_kaj_policy_config', value: 'get_kaj_policy_config' }
    ]}
>
<TabItem value="folders_get_kaj_policy_config">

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
    <td>Identifier. Represents the resource name for this KeyAccessJustificationsPolicyConfig in the format of "&#123;organizations|folders|projects&#125;/*/kajPolicyConfig".</td>
</tr>
<tr>
    <td><CopyableCode code="defaultKeyAccessJustificationPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. Specifies the default key access justifications (KAJ) policy used when a CryptoKey is created in this folder. This is only used when a Key Access Justifications policy is not provided in the CreateCryptoKeyRequest. This overrides any default policies in its ancestry. If this field is unset, or is set but contains an empty allowed_access_reasons list, no default Key Access Justifications (KAJ) policy configuration is active. In this scenario, all newly created keys will default to an "allow-all" policy. (id: KeyAccessJustificationsPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="defaultPolicyAvailable" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether this parent resource is available to default policy feature. Please consult [the prerequisite of default policy feature](https://cloud.google.com/assured-workloads/key-access-justifications/docs/set-default-policy#before) for more details.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_get_kaj_policy_config">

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
    <td>Identifier. Represents the resource name for this KeyAccessJustificationsPolicyConfig in the format of "&#123;organizations|folders|projects&#125;/*/kajPolicyConfig".</td>
</tr>
<tr>
    <td><CopyableCode code="defaultKeyAccessJustificationPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. Specifies the default key access justifications (KAJ) policy used when a CryptoKey is created in this folder. This is only used when a Key Access Justifications policy is not provided in the CreateCryptoKeyRequest. This overrides any default policies in its ancestry. If this field is unset, or is set but contains an empty allowed_access_reasons list, no default Key Access Justifications (KAJ) policy configuration is active. In this scenario, all newly created keys will default to an "allow-all" policy. (id: KeyAccessJustificationsPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="defaultPolicyAvailable" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether this parent resource is available to default policy feature. Please consult [the prerequisite of default policy feature](https://cloud.google.com/assured-workloads/key-access-justifications/docs/set-default-policy#before) for more details.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="get_kaj_policy_config">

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
    <td>Identifier. Represents the resource name for this KeyAccessJustificationsPolicyConfig in the format of "&#123;organizations|folders|projects&#125;/*/kajPolicyConfig".</td>
</tr>
<tr>
    <td><CopyableCode code="defaultKeyAccessJustificationPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. Specifies the default key access justifications (KAJ) policy used when a CryptoKey is created in this folder. This is only used when a Key Access Justifications policy is not provided in the CreateCryptoKeyRequest. This overrides any default policies in its ancestry. If this field is unset, or is set but contains an empty allowed_access_reasons list, no default Key Access Justifications (KAJ) policy configuration is active. In this scenario, all newly created keys will default to an "allow-all" policy. (id: KeyAccessJustificationsPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="defaultPolicyAvailable" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether this parent resource is available to default policy feature. Please consult [the prerequisite of default policy feature](https://cloud.google.com/assured-workloads/key-access-justifications/docs/set-default-policy#before) for more details.</td>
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
    <td><a href="#folders_get_kaj_policy_config"><CopyableCode code="folders_get_kaj_policy_config" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td></td>
    <td>Gets the KeyAccessJustificationsPolicyConfig for a given organization, folder, or project.</td>
</tr>
<tr>
    <td><a href="#organizations_get_kaj_policy_config"><CopyableCode code="organizations_get_kaj_policy_config" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td></td>
    <td>Gets the KeyAccessJustificationsPolicyConfig for a given organization, folder, or project.</td>
</tr>
<tr>
    <td><a href="#get_kaj_policy_config"><CopyableCode code="get_kaj_policy_config" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the KeyAccessJustificationsPolicyConfig for a given organization, folder, or project.</td>
</tr>
<tr>
    <td><a href="#folders_update_kaj_policy_config"><CopyableCode code="folders_update_kaj_policy_config" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the KeyAccessJustificationsPolicyConfig for a given organization, folder, or project.</td>
</tr>
<tr>
    <td><a href="#organizations_update_kaj_policy_config"><CopyableCode code="organizations_update_kaj_policy_config" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the KeyAccessJustificationsPolicyConfig for a given organization, folder, or project.</td>
</tr>
<tr>
    <td><a href="#update_kaj_policy_config"><CopyableCode code="update_kaj_policy_config" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the KeyAccessJustificationsPolicyConfig for a given organization, folder, or project.</td>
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
    defaultValue="folders_get_kaj_policy_config"
    values={[
        { label: 'folders_get_kaj_policy_config', value: 'folders_get_kaj_policy_config' },
        { label: 'organizations_get_kaj_policy_config', value: 'organizations_get_kaj_policy_config' },
        { label: 'get_kaj_policy_config', value: 'get_kaj_policy_config' }
    ]}
>
<TabItem value="folders_get_kaj_policy_config">

Gets the KeyAccessJustificationsPolicyConfig for a given organization, folder, or project.

```sql
SELECT
name,
defaultKeyAccessJustificationPolicy,
defaultPolicyAvailable
FROM google.cloudkms.kaj_policy_config
WHERE folders_id = '{{ folders_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_get_kaj_policy_config">

Gets the KeyAccessJustificationsPolicyConfig for a given organization, folder, or project.

```sql
SELECT
name,
defaultKeyAccessJustificationPolicy,
defaultPolicyAvailable
FROM google.cloudkms.kaj_policy_config
WHERE organizations_id = '{{ organizations_id }}' -- required
;
```
</TabItem>
<TabItem value="get_kaj_policy_config">

Gets the KeyAccessJustificationsPolicyConfig for a given organization, folder, or project.

```sql
SELECT
name,
defaultKeyAccessJustificationPolicy,
defaultPolicyAvailable
FROM google.cloudkms.kaj_policy_config
WHERE projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="folders_update_kaj_policy_config"
    values={[
        { label: 'folders_update_kaj_policy_config', value: 'folders_update_kaj_policy_config' },
        { label: 'organizations_update_kaj_policy_config', value: 'organizations_update_kaj_policy_config' },
        { label: 'update_kaj_policy_config', value: 'update_kaj_policy_config' }
    ]}
>
<TabItem value="folders_update_kaj_policy_config">

Updates the KeyAccessJustificationsPolicyConfig for a given organization, folder, or project.

```sql
UPDATE google.cloudkms.kaj_policy_config
SET 
data__defaultKeyAccessJustificationPolicy = '{{ defaultKeyAccessJustificationPolicy }}',
data__name = '{{ name }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
defaultKeyAccessJustificationPolicy,
defaultPolicyAvailable;
```
</TabItem>
<TabItem value="organizations_update_kaj_policy_config">

Updates the KeyAccessJustificationsPolicyConfig for a given organization, folder, or project.

```sql
UPDATE google.cloudkms.kaj_policy_config
SET 
data__defaultKeyAccessJustificationPolicy = '{{ defaultKeyAccessJustificationPolicy }}',
data__name = '{{ name }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
defaultKeyAccessJustificationPolicy,
defaultPolicyAvailable;
```
</TabItem>
<TabItem value="update_kaj_policy_config">

Updates the KeyAccessJustificationsPolicyConfig for a given organization, folder, or project.

```sql
UPDATE google.cloudkms.kaj_policy_config
SET 
data__defaultKeyAccessJustificationPolicy = '{{ defaultKeyAccessJustificationPolicy }}',
data__name = '{{ name }}'
WHERE 
projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
defaultKeyAccessJustificationPolicy,
defaultPolicyAvailable;
```
</TabItem>
</Tabs>
