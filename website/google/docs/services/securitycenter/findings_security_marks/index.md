--- 
title: findings_security_marks
hide_title: false
hide_table_of_contents: false
keywords:
  - findings_security_marks
  - securitycenter
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the findings_security_marks resource in the google securitycenter service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>findings_security_marks</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="findings_security_marks" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.securitycenter.findings_security_marks" /></td></tr>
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
    <td><a href="#folders_sources_findings_update_security_marks"><CopyableCode code="folders_sources_findings_update_security_marks" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-sources_id"><code>sources_id</code></a>, <a href="#parameter-findings_id"><code>findings_id</code></a></td>
    <td><a href="#parameter-start_time"><code>start_time</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_sources_findings_update_security_marks"><CopyableCode code="organizations_sources_findings_update_security_marks" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-sources_id"><code>sources_id</code></a>, <a href="#parameter-findings_id"><code>findings_id</code></a></td>
    <td><a href="#parameter-start_time"><code>start_time</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_sources_findings_update_security_marks"><CopyableCode code="projects_sources_findings_update_security_marks" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-sources_id"><code>sources_id</code></a>, <a href="#parameter-findings_id"><code>findings_id</code></a></td>
    <td><a href="#parameter-start_time"><code>start_time</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td></td>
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
<tr id="parameter-findings_id">
    <td><CopyableCode code="findings_id" /></td>
    <td><code>string</code></td>
    <td> (wire: findingsId)</td>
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
<tr id="parameter-sources_id">
    <td><CopyableCode code="sources_id" /></td>
    <td><code>string</code></td>
    <td> (wire: sourcesId)</td>
</tr>
<tr id="parameter-start_time">
    <td><CopyableCode code="start_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: startTime)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `UPDATE` examples

<Tabs
    defaultValue="folders_sources_findings_update_security_marks"
    values={[
        { label: 'folders_sources_findings_update_security_marks', value: 'folders_sources_findings_update_security_marks' },
        { label: 'organizations_sources_findings_update_security_marks', value: 'organizations_sources_findings_update_security_marks' },
        { label: 'projects_sources_findings_update_security_marks', value: 'projects_sources_findings_update_security_marks' }
    ]}
>
<TabItem value="folders_sources_findings_update_security_marks">

No description available.

```sql
UPDATE google.securitycenter.findings_security_marks
SET 
data__canonicalName = '{{ canonicalName }}',
data__marks = '{{ marks }}',
data__name = '{{ name }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND sources_id = '{{ sources_id }}' --required
AND findings_id = '{{ findings_id }}' --required
AND start_time = '{{ start_time}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
canonicalName,
marks;
```
</TabItem>
<TabItem value="organizations_sources_findings_update_security_marks">

No description available.

```sql
UPDATE google.securitycenter.findings_security_marks
SET 
data__canonicalName = '{{ canonicalName }}',
data__marks = '{{ marks }}',
data__name = '{{ name }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND sources_id = '{{ sources_id }}' --required
AND findings_id = '{{ findings_id }}' --required
AND start_time = '{{ start_time}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
canonicalName,
marks;
```
</TabItem>
<TabItem value="projects_sources_findings_update_security_marks">

No description available.

```sql
UPDATE google.securitycenter.findings_security_marks
SET 
data__canonicalName = '{{ canonicalName }}',
data__marks = '{{ marks }}',
data__name = '{{ name }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND sources_id = '{{ sources_id }}' --required
AND findings_id = '{{ findings_id }}' --required
AND start_time = '{{ start_time}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
canonicalName,
marks;
```
</TabItem>
</Tabs>
