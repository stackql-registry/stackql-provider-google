--- 
title: instance_groups_iam_policies
hide_title: false
hide_table_of_contents: false
keywords:
  - instance_groups_iam_policies
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the instance_groups_iam_policies resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>instance_groups_iam_policies</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="instance_groups_iam_policies" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.instance_groups_iam_policies" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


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
    <td><a href="#region_instance_groups_test_iam_permissions"><CopyableCode code="region_instance_groups_test_iam_permissions" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-resource"><code>resource</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns permissions that a caller has on the specified resource.</td>
</tr>
<tr>
    <td><a href="#test_iam_permissions"><CopyableCode code="test_iam_permissions" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-resource"><code>resource</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns permissions that a caller has on the specified resource.</td>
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
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-region">
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-resource">
    <td><CopyableCode code="resource" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-zone">
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="region_instance_groups_test_iam_permissions"
    values={[
        { label: 'region_instance_groups_test_iam_permissions', value: 'region_instance_groups_test_iam_permissions' },
        { label: 'test_iam_permissions', value: 'test_iam_permissions' }
    ]}
>
<TabItem value="region_instance_groups_test_iam_permissions">

Returns permissions that a caller has on the specified resource.

```sql
EXEC google.compute.instance_groups_iam_policies.region_instance_groups_test_iam_permissions 
@region='{{ region }}' --required, 
@resource='{{ resource }}' --required, 
@project='{{ project }}' --required 
@@json=
'{
"permissions": "{{ permissions }}"
}'
;
```
</TabItem>
<TabItem value="test_iam_permissions">

Returns permissions that a caller has on the specified resource.

```sql
EXEC google.compute.instance_groups_iam_policies.test_iam_permissions 
@zone='{{ zone }}' --required, 
@resource='{{ resource }}' --required, 
@project='{{ project }}' --required 
@@json=
'{
"permissions": "{{ permissions }}"
}'
;
```
</TabItem>
</Tabs>
