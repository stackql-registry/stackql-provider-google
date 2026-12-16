--- 
title: cmek_configs
hide_title: false
hide_table_of_contents: false
keywords:
  - cmek_configs
  - discoveryengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the cmek_configs resource in the google discoveryengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>cmek_configs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="cmek_configs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.discoveryengine.cmek_configs" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_cmek_configs_get"
    values={[
        { label: 'projects_locations_cmek_configs_get', value: 'projects_locations_cmek_configs_get' },
        { label: 'projects_locations_cmek_configs_list', value: 'projects_locations_cmek_configs_list' }
    ]}
>
<TabItem value="projects_locations_cmek_configs_get">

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
    <td>Required. The name of the CmekConfig of the form `projects/&#123;project&#125;/locations/&#123;location&#125;/cmekConfig` or `projects/&#123;project&#125;/locations/&#123;location&#125;/cmekConfigs/&#123;cmek_config&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="isDefault" /></td>
    <td><code>boolean</code></td>
    <td>Output only. The default CmekConfig for the Customer.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKey" /></td>
    <td><code>string</code></td>
    <td>Required. KMS key resource name which will be used to encrypt resources `projects/&#123;project&#125;/locations/&#123;location&#125;/keyRings/&#123;keyRing&#125;/cryptoKeys/&#123;keyId&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. KMS key version resource name which will be used to encrypt resources `/cryptoKeyVersions/&#123;keyVersion&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="lastRotationTimestampMicros" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The timestamp of the last key rotation.</td>
</tr>
<tr>
    <td><CopyableCode code="notebooklmState" /></td>
    <td><code>string</code></td>
    <td>Output only. Whether the NotebookLM Corpus is ready to be used. (NOTEBOOK_LM_STATE_UNSPECIFIED, NOTEBOOK_LM_NOT_READY, NOTEBOOK_LM_READY, NOTEBOOK_LM_NOT_ENABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="singleRegionKeys" /></td>
    <td><code>array</code></td>
    <td>Optional. Single-regional CMEKs that are required for some VAIS features.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The states of the CmekConfig. (STATE_UNSPECIFIED, CREATING, ACTIVE, KEY_ISSUE, DELETING, DELETE_FAILED, UNUSABLE, ACTIVE_ROTATING, DELETED, EXPIRED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_cmek_configs_list">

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
    <td><CopyableCode code="cmekConfigs" /></td>
    <td><code>array</code></td>
    <td>All the customer's CmekConfigs.</td>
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
    <td><a href="#projects_locations_cmek_configs_get"><CopyableCode code="projects_locations_cmek_configs_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-cmek_configs_id"><code>cmek_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the CmekConfig.</td>
</tr>
<tr>
    <td><a href="#projects_locations_cmek_configs_list"><CopyableCode code="projects_locations_cmek_configs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Lists all the CmekConfigs with the project.</td>
</tr>
<tr>
    <td><a href="#projects_locations_cmek_configs_patch"><CopyableCode code="projects_locations_cmek_configs_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-cmek_configs_id"><code>cmek_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-set_default"><code>set_default</code></a></td>
    <td>Provisions a CMEK key for use in a location of a customer's project. This method will also conduct location validation on the provided cmekConfig to make sure the key is valid and can be used in the selected location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_cmek_configs_delete"><CopyableCode code="projects_locations_cmek_configs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-cmek_configs_id"><code>cmek_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>De-provisions a CmekConfig.</td>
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
<tr id="parameter-cmek_configs_id">
    <td><CopyableCode code="cmek_configs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: cmekConfigsId)</td>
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
<tr id="parameter-set_default">
    <td><CopyableCode code="set_default" /></td>
    <td><code>boolean</code></td>
    <td> (wire: setDefault)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_cmek_configs_get"
    values={[
        { label: 'projects_locations_cmek_configs_get', value: 'projects_locations_cmek_configs_get' },
        { label: 'projects_locations_cmek_configs_list', value: 'projects_locations_cmek_configs_list' }
    ]}
>
<TabItem value="projects_locations_cmek_configs_get">

Gets the CmekConfig.

```sql
SELECT
name,
isDefault,
kmsKey,
kmsKeyVersion,
lastRotationTimestampMicros,
notebooklmState,
singleRegionKeys,
state
FROM google.discoveryengine.cmek_configs
WHERE locations_id = '{{ locations_id }}' -- required
AND cmek_configs_id = '{{ cmek_configs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_cmek_configs_list">

Lists all the CmekConfigs with the project.

```sql
SELECT
cmekConfigs
FROM google.discoveryengine.cmek_configs
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_cmek_configs_patch"
    values={[
        { label: 'projects_locations_cmek_configs_patch', value: 'projects_locations_cmek_configs_patch' }
    ]}
>
<TabItem value="projects_locations_cmek_configs_patch">

Provisions a CMEK key for use in a location of a customer's project. This method will also conduct location validation on the provided cmekConfig to make sure the key is valid and can be used in the selected location.

```sql
UPDATE google.discoveryengine.cmek_configs
SET 
data__kmsKey = '{{ kmsKey }}',
data__name = '{{ name }}',
data__singleRegionKeys = '{{ singleRegionKeys }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND cmek_configs_id = '{{ cmek_configs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND set_default = {{ set_default}}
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
    defaultValue="projects_locations_cmek_configs_delete"
    values={[
        { label: 'projects_locations_cmek_configs_delete', value: 'projects_locations_cmek_configs_delete' }
    ]}
>
<TabItem value="projects_locations_cmek_configs_delete">

De-provisions a CmekConfig.

```sql
DELETE FROM google.discoveryengine.cmek_configs
WHERE locations_id = '{{ locations_id }}' --required
AND cmek_configs_id = '{{ cmek_configs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
