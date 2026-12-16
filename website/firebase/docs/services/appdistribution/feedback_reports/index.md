--- 
title: feedback_reports
hide_title: false
hide_table_of_contents: false
keywords:
  - feedback_reports
  - appdistribution
  - firebase
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the feedback_reports resource in the firebase appdistribution service using SQL"
custom_edit_url: null
image: /img/stackql-firebase-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>feedback_reports</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="feedback_reports" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="firebase.appdistribution.feedback_reports" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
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
    <td>The name of the feedback report resource. Format: `projects/&#123;project_number&#125;/apps/&#123;app&#125;/releases/&#123;release&#125;/feedbackReports/&#123;feedback_report&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the feedback report was created.</td>
</tr>
<tr>
    <td><CopyableCode code="firebaseConsoleUri" /></td>
    <td><code>string</code></td>
    <td>Output only. A link to the Firebase console displaying the feedback report.</td>
</tr>
<tr>
    <td><CopyableCode code="screenshotUri" /></td>
    <td><code>string</code></td>
    <td>Output only. A signed link (which expires in one hour) that lets you directly download the screenshot.</td>
</tr>
<tr>
    <td><CopyableCode code="tester" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the tester who submitted the feedback report.</td>
</tr>
<tr>
    <td><CopyableCode code="text" /></td>
    <td><code>string</code></td>
    <td>Output only. The text of the feedback report.</td>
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
    <td>The name of the feedback report resource. Format: `projects/&#123;project_number&#125;/apps/&#123;app&#125;/releases/&#123;release&#125;/feedbackReports/&#123;feedback_report&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the feedback report was created.</td>
</tr>
<tr>
    <td><CopyableCode code="firebaseConsoleUri" /></td>
    <td><code>string</code></td>
    <td>Output only. A link to the Firebase console displaying the feedback report.</td>
</tr>
<tr>
    <td><CopyableCode code="screenshotUri" /></td>
    <td><code>string</code></td>
    <td>Output only. A signed link (which expires in one hour) that lets you directly download the screenshot.</td>
</tr>
<tr>
    <td><CopyableCode code="tester" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the tester who submitted the feedback report.</td>
</tr>
<tr>
    <td><CopyableCode code="text" /></td>
    <td><code>string</code></td>
    <td>Output only. The text of the feedback report.</td>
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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-releases_id"><code>releases_id</code></a>, <a href="#parameter-feedback_reports_id"><code>feedback_reports_id</code></a></td>
    <td></td>
    <td>Gets a feedback report.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-releases_id"><code>releases_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists feedback reports. By default, sorts by `createTime` in descending order.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-releases_id"><code>releases_id</code></a>, <a href="#parameter-feedback_reports_id"><code>feedback_reports_id</code></a></td>
    <td></td>
    <td>Deletes a feedback report.</td>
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
<tr id="parameter-apps_id">
    <td><CopyableCode code="apps_id" /></td>
    <td><code>string</code></td>
    <td> (wire: appsId)</td>
</tr>
<tr id="parameter-feedback_reports_id">
    <td><CopyableCode code="feedback_reports_id" /></td>
    <td><code>string</code></td>
    <td> (wire: feedbackReportsId)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-releases_id">
    <td><CopyableCode code="releases_id" /></td>
    <td><code>string</code></td>
    <td> (wire: releasesId)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets a feedback report.

```sql
SELECT
name,
createTime,
firebaseConsoleUri,
screenshotUri,
tester,
text
FROM firebase.appdistribution.feedback_reports
WHERE projects_id = '{{ projects_id }}' -- required
AND apps_id = '{{ apps_id }}' -- required
AND releases_id = '{{ releases_id }}' -- required
AND feedback_reports_id = '{{ feedback_reports_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists feedback reports. By default, sorts by `createTime` in descending order.

```sql
SELECT
name,
createTime,
firebaseConsoleUri,
screenshotUri,
tester,
text
FROM firebase.appdistribution.feedback_reports
WHERE projects_id = '{{ projects_id }}' -- required
AND apps_id = '{{ apps_id }}' -- required
AND releases_id = '{{ releases_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a feedback report.

```sql
DELETE FROM firebase.appdistribution.feedback_reports
WHERE projects_id = '{{ projects_id }}' --required
AND apps_id = '{{ apps_id }}' --required
AND releases_id = '{{ releases_id }}' --required
AND feedback_reports_id = '{{ feedback_reports_id }}' --required
;
```
</TabItem>
</Tabs>
