--- 
title: interconnect_attachment_groups_operational_status
hide_title: false
hide_table_of_contents: false
keywords:
  - interconnect_attachment_groups_operational_status
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the interconnect_attachment_groups_operational_status resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>interconnect_attachment_groups_operational_status</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="interconnect_attachment_groups_operational_status" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.interconnect_attachment_groups_operational_status" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_operational_status"
    values={[
        { label: 'get_operational_status', value: 'get_operational_status' }
    ]}
>
<TabItem value="get_operational_status">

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
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="result" /></td>
    <td><code>object</code></td>
    <td> (id: InterconnectAttachmentGroupsOperationalStatus)</td>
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
    <td><a href="#get_operational_status"><CopyableCode code="get_operational_status" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-interconnect_attachment_group"><code>interconnect_attachment_group</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the InterconnectAttachmentStatuses for the specified<br />InterconnectAttachmentGroup resource.</td>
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
<tr id="parameter-interconnect_attachment_group">
    <td><CopyableCode code="interconnect_attachment_group" /></td>
    <td><code>string</code></td>
    <td> (wire: interconnectAttachmentGroup)</td>
</tr>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_operational_status"
    values={[
        { label: 'get_operational_status', value: 'get_operational_status' }
    ]}
>
<TabItem value="get_operational_status">

Returns the InterconnectAttachmentStatuses for the specified<br />InterconnectAttachmentGroup resource.

```sql
SELECT
etag,
result
FROM google.compute.interconnect_attachment_groups_operational_status
WHERE interconnect_attachment_group = '{{ interconnect_attachment_group }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
</Tabs>
