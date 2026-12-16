--- 
title: environments_debugmask
hide_title: false
hide_table_of_contents: false
keywords:
  - environments_debugmask
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the environments_debugmask resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>environments_debugmask</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="environments_debugmask" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.environments_debugmask" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_environments_get_debugmask"
    values={[
        { label: 'organizations_environments_get_debugmask', value: 'organizations_environments_get_debugmask' }
    ]}
>
<TabItem value="organizations_environments_get_debugmask">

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
    <td>Name of the debug mask.</td>
</tr>
<tr>
    <td><CopyableCode code="faultJSONPaths" /></td>
    <td><code>array</code></td>
    <td>List of JSON paths that specify the JSON elements to be filtered from JSON payloads in error flows.</td>
</tr>
<tr>
    <td><CopyableCode code="faultXPaths" /></td>
    <td><code>array</code></td>
    <td>List of XPaths that specify the XML elements to be filtered from XML payloads in error flows.</td>
</tr>
<tr>
    <td><CopyableCode code="namespaces" /></td>
    <td><code>object</code></td>
    <td>Map of namespaces to URIs.</td>
</tr>
<tr>
    <td><CopyableCode code="requestJSONPaths" /></td>
    <td><code>array</code></td>
    <td>List of JSON paths that specify the JSON elements to be filtered from JSON request message payloads.</td>
</tr>
<tr>
    <td><CopyableCode code="requestXPaths" /></td>
    <td><code>array</code></td>
    <td>List of XPaths that specify the XML elements to be filtered from XML request message payloads.</td>
</tr>
<tr>
    <td><CopyableCode code="responseJSONPaths" /></td>
    <td><code>array</code></td>
    <td>List of JSON paths that specify the JSON elements to be filtered from JSON response message payloads.</td>
</tr>
<tr>
    <td><CopyableCode code="responseXPaths" /></td>
    <td><code>array</code></td>
    <td>List of XPaths that specify the XML elements to be filtered from XML response message payloads.</td>
</tr>
<tr>
    <td><CopyableCode code="variables" /></td>
    <td><code>array</code></td>
    <td>List of variables that should be masked from the debug output.</td>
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
    <td><a href="#organizations_environments_get_debugmask"><CopyableCode code="organizations_environments_get_debugmask" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a></td>
    <td></td>
    <td>Gets the debug mask singleton resource for an environment.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_update_debugmask"><CopyableCode code="organizations_environments_update_debugmask" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a></td>
    <td><a href="#parameter-replace_repeated_fields"><code>replace_repeated_fields</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the debug mask singleton resource for an environment.</td>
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
<tr id="parameter-environments_id">
    <td><CopyableCode code="environments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: environmentsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-replace_repeated_fields">
    <td><CopyableCode code="replace_repeated_fields" /></td>
    <td><code>boolean</code></td>
    <td> (wire: replaceRepeatedFields)</td>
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
    defaultValue="organizations_environments_get_debugmask"
    values={[
        { label: 'organizations_environments_get_debugmask', value: 'organizations_environments_get_debugmask' }
    ]}
>
<TabItem value="organizations_environments_get_debugmask">

Gets the debug mask singleton resource for an environment.

```sql
SELECT
name,
faultJSONPaths,
faultXPaths,
namespaces,
requestJSONPaths,
requestXPaths,
responseJSONPaths,
responseXPaths,
variables
FROM google.apigee.environments_debugmask
WHERE organizations_id = '{{ organizations_id }}' -- required
AND environments_id = '{{ environments_id }}' -- required
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_environments_update_debugmask"
    values={[
        { label: 'organizations_environments_update_debugmask', value: 'organizations_environments_update_debugmask' }
    ]}
>
<TabItem value="organizations_environments_update_debugmask">

Updates the debug mask singleton resource for an environment.

```sql
UPDATE google.apigee.environments_debugmask
SET 
data__faultJSONPaths = '{{ faultJSONPaths }}',
data__faultXPaths = '{{ faultXPaths }}',
data__name = '{{ name }}',
data__namespaces = '{{ namespaces }}',
data__requestJSONPaths = '{{ requestJSONPaths }}',
data__requestXPaths = '{{ requestXPaths }}',
data__responseJSONPaths = '{{ responseJSONPaths }}',
data__responseXPaths = '{{ responseXPaths }}',
data__variables = '{{ variables }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND environments_id = '{{ environments_id }}' --required
AND replace_repeated_fields = {{ replace_repeated_fields}}
AND update_mask = '{{ update_mask}}'
RETURNING
name,
faultJSONPaths,
faultXPaths,
namespaces,
requestJSONPaths,
requestXPaths,
responseJSONPaths,
responseXPaths,
variables;
```
</TabItem>
</Tabs>
