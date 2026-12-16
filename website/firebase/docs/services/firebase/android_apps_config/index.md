--- 
title: android_apps_config
hide_title: false
hide_table_of_contents: false
keywords:
  - android_apps_config
  - firebase
  - firebase
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the android_apps_config resource in the firebase firebase service using SQL"
custom_edit_url: null
image: /img/stackql-firebase-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>android_apps_config</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="android_apps_config" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="firebase.firebase.android_apps_config" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_config"
    values={[
        { label: 'get_config', value: 'get_config' }
    ]}
>
<TabItem value="get_config">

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
    <td><CopyableCode code="configFileContents" /></td>
    <td><code>string (byte)</code></td>
    <td>The contents of the JSON configuration file.</td>
</tr>
<tr>
    <td><CopyableCode code="configFilename" /></td>
    <td><code>string</code></td>
    <td>The filename that the configuration artifact for the `AndroidApp` is typically saved as. For example: `google-services.json`</td>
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
    <td><a href="#get_config"><CopyableCode code="get_config" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-android_apps_id"><code>android_apps_id</code></a></td>
    <td></td>
    <td>Gets the configuration artifact associated with the specified AndroidApp.</td>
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
<tr id="parameter-android_apps_id">
    <td><CopyableCode code="android_apps_id" /></td>
    <td><code>string</code></td>
    <td> (wire: androidAppsId)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_config"
    values={[
        { label: 'get_config', value: 'get_config' }
    ]}
>
<TabItem value="get_config">

Gets the configuration artifact associated with the specified AndroidApp.

```sql
SELECT
configFileContents,
configFilename
FROM firebase.firebase.android_apps_config
WHERE projects_id = '{{ projects_id }}' -- required
AND android_apps_id = '{{ android_apps_id }}' -- required
;
```
</TabItem>
</Tabs>
