--- 
title: restore_plans_tags
hide_title: false
hide_table_of_contents: false
keywords:
  - restore_plans_tags
  - gkebackup
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the restore_plans_tags resource in the google gkebackup service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>restore_plans_tags</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="restore_plans_tags" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.gkebackup.restore_plans_tags" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_tags"
    values={[
        { label: 'get_tags', value: 'get_tags' }
    ]}
>
<TabItem value="get_tags">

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
    <td>Required. The full resource name of the service resource.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>A checksum based on the current bindings. This field is always set in server responses.</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>object</code></td>
    <td>Required. Tag keys/values directly bound to this resource. Each item in the map must be expressed as " : ". For example: "123/environment" : "production", "123/costCenter" : "marketing"</td>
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
    <td><a href="#get_tags"><CopyableCode code="get_tags" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-restore_plans_id"><code>restore_plans_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns tags directly bound to a GCP resource.</td>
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
<tr id="parameter-restore_plans_id">
    <td><CopyableCode code="restore_plans_id" /></td>
    <td><code>string</code></td>
    <td> (wire: restorePlansId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_tags"
    values={[
        { label: 'get_tags', value: 'get_tags' }
    ]}
>
<TabItem value="get_tags">

Returns tags directly bound to a GCP resource.

```sql
SELECT
name,
etag,
tags
FROM google.gkebackup.restore_plans_tags
WHERE locations_id = '{{ locations_id }}' -- required
AND restore_plans_id = '{{ restore_plans_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>
