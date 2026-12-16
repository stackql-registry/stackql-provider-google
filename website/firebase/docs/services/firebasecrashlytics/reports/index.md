--- 
title: reports
hide_title: false
hide_table_of_contents: false
keywords:
  - reports
  - firebasecrashlytics
  - firebase
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the reports resource in the firebase firebasecrashlytics service using SQL"
custom_edit_url: null
image: /img/stackql-firebase-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>reports</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="reports" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="firebase.firebasecrashlytics.reports" /></td></tr>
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
    <td>The name of the report. Format: "projects/&#123;project&#125;/apps/&#123;app_id&#125;/reports/&#123;report&#125;".</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. The displayable title of the report.</td>
</tr>
<tr>
    <td><CopyableCode code="groups" /></td>
    <td><code>array</code></td>
    <td>Aggregate event statistics in the report will be grouped by a dimension, such as by issue or by version. The response contains one element per group, and all ReportGroup messages will have the same parent field.</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>Output only. A page token used to retrieve additional report groups. If this field is not present, there are no subsequent pages available to retrieve.</td>
</tr>
<tr>
    <td><CopyableCode code="totalSize" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The total number of groups retrievable by the request.</td>
</tr>
<tr>
    <td><CopyableCode code="usage" /></td>
    <td><code>string</code></td>
    <td>Usage instructions for the report with a description of the result metrics. This field contains a description of the underlying query and describes the expected response data with any known caveats. This string can be displayed in the UI of any integration that offers comprehensive access to all Crashlytics reports.</td>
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
    <td><CopyableCode code="reports" /></td>
    <td><code>array</code></td>
    <td>The report objects returned will contain their names and usage instructions, but include no results. Use the `GetReport` method to run the report and obtain the paged results.</td>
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
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-reports_id"><code>reports_id</code></a></td>
    <td><a href="#parameter-filter.browser.display_names"><code>filter.browser.display_names</code></a>, <a href="#parameter-filter.device.display_names"><code>filter.device.display_names</code></a>, <a href="#parameter-filter.device.form_factors"><code>filter.device.form_factors</code></a>, <a href="#parameter-filter.interval.end_time"><code>filter.interval.end_time</code></a>, <a href="#parameter-filter.interval.start_time"><code>filter.interval.start_time</code></a>, <a href="#parameter-filter.issue.content"><code>filter.issue.content</code></a>, <a href="#parameter-filter.issue.error_types"><code>filter.issue.error_types</code></a>, <a href="#parameter-filter.issue.id"><code>filter.issue.id</code></a>, <a href="#parameter-filter.issue.signals"><code>filter.issue.signals</code></a>, <a href="#parameter-filter.issue.state"><code>filter.issue.state</code></a>, <a href="#parameter-filter.issue.states"><code>filter.issue.states</code></a>, <a href="#parameter-filter.issue.variant_id"><code>filter.issue.variant_id</code></a>, <a href="#parameter-filter.operating_system.display_names"><code>filter.operating_system.display_names</code></a>, <a href="#parameter-filter.version.display_names"><code>filter.version.display_names</code></a>, <a href="#parameter-granularity"><code>granularity</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Get a report with its computed results.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a></td>
    <td></td>
    <td>List all of the available reports.</td>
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
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-reports_id">
    <td><CopyableCode code="reports_id" /></td>
    <td><code>string</code></td>
    <td> (wire: reportsId)</td>
</tr>
<tr id="parameter-filter.browser.display_names">
    <td><CopyableCode code="filter.browser.display_names" /></td>
    <td><code>string</code></td>
    <td> (wire: filter.browser.displayNames)</td>
</tr>
<tr id="parameter-filter.device.display_names">
    <td><CopyableCode code="filter.device.display_names" /></td>
    <td><code>string</code></td>
    <td> (wire: filter.device.displayNames)</td>
</tr>
<tr id="parameter-filter.device.form_factors">
    <td><CopyableCode code="filter.device.form_factors" /></td>
    <td><code>string</code></td>
    <td> (wire: filter.device.formFactors)</td>
</tr>
<tr id="parameter-filter.interval.end_time">
    <td><CopyableCode code="filter.interval.end_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: filter.interval.endTime)</td>
</tr>
<tr id="parameter-filter.interval.start_time">
    <td><CopyableCode code="filter.interval.start_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: filter.interval.startTime)</td>
</tr>
<tr id="parameter-filter.issue.content">
    <td><CopyableCode code="filter.issue.content" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter.issue.error_types">
    <td><CopyableCode code="filter.issue.error_types" /></td>
    <td><code>string</code></td>
    <td> (wire: filter.issue.errorTypes)</td>
</tr>
<tr id="parameter-filter.issue.id">
    <td><CopyableCode code="filter.issue.id" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter.issue.signals">
    <td><CopyableCode code="filter.issue.signals" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter.issue.state">
    <td><CopyableCode code="filter.issue.state" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter.issue.states">
    <td><CopyableCode code="filter.issue.states" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter.issue.variant_id">
    <td><CopyableCode code="filter.issue.variant_id" /></td>
    <td><code>string</code></td>
    <td> (wire: filter.issue.variantId)</td>
</tr>
<tr id="parameter-filter.operating_system.display_names">
    <td><CopyableCode code="filter.operating_system.display_names" /></td>
    <td><code>string</code></td>
    <td> (wire: filter.operatingSystem.displayNames)</td>
</tr>
<tr id="parameter-filter.version.display_names">
    <td><CopyableCode code="filter.version.display_names" /></td>
    <td><code>string</code></td>
    <td> (wire: filter.version.displayNames)</td>
</tr>
<tr id="parameter-granularity">
    <td><CopyableCode code="granularity" /></td>
    <td><code>string</code></td>
    <td></td>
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

Get a report with its computed results.

```sql
SELECT
name,
displayName,
groups,
nextPageToken,
totalSize,
usage
FROM firebase.firebasecrashlytics.reports
WHERE projects_id = '{{ projects_id }}' -- required
AND apps_id = '{{ apps_id }}' -- required
AND reports_id = '{{ reports_id }}' -- required
AND filter.browser.display_names = '{{ filter.browser.display_names }}'
AND filter.device.display_names = '{{ filter.device.display_names }}'
AND filter.device.form_factors = '{{ filter.device.form_factors }}'
AND filter.interval.end_time = '{{ filter.interval.end_time }}'
AND filter.interval.start_time = '{{ filter.interval.start_time }}'
AND filter.issue.content = '{{ filter.issue.content }}'
AND filter.issue.error_types = '{{ filter.issue.error_types }}'
AND filter.issue.id = '{{ filter.issue.id }}'
AND filter.issue.signals = '{{ filter.issue.signals }}'
AND filter.issue.state = '{{ filter.issue.state }}'
AND filter.issue.states = '{{ filter.issue.states }}'
AND filter.issue.variant_id = '{{ filter.issue.variant_id }}'
AND filter.operating_system.display_names = '{{ filter.operating_system.display_names }}'
AND filter.version.display_names = '{{ filter.version.display_names }}'
AND granularity = '{{ granularity }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="list">

List all of the available reports.

```sql
SELECT
reports
FROM firebase.firebasecrashlytics.reports
WHERE projects_id = '{{ projects_id }}' -- required
AND apps_id = '{{ apps_id }}' -- required
;
```
</TabItem>
</Tabs>
