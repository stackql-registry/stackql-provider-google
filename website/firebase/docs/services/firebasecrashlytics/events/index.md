--- 
title: events
hide_title: false
hide_table_of_contents: false
keywords:
  - events
  - firebasecrashlytics
  - firebase
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the events resource in the firebase firebasecrashlytics service using SQL"
custom_edit_url: null
image: /img/stackql-firebase-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>events</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="events" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="firebase.firebasecrashlytics.events" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="batch_get"
    values={[
        { label: 'batch_get', value: 'batch_get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="batch_get">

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
    <td><CopyableCode code="events" /></td>
    <td><code>array</code></td>
    <td>The list of retrieved events.</td>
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
    <td>Required. Output only. Immutable. Identifier. The name of the event resource. Format: "projects/&#123;project&#125;/apps/&#123;app_id&#125;/events/&#123;event&#125;".</td>
</tr>
<tr>
    <td><CopyableCode code="appOrientation" /></td>
    <td><code>string</code></td>
    <td>App orientation at the time of the crash (portrait or landscape).</td>
</tr>
<tr>
    <td><CopyableCode code="blameFrame" /></td>
    <td><code>object</code></td>
    <td>The stack trace frame blamed by Crashlytics processing. May not be present in future analyzer. (id: Frame)</td>
</tr>
<tr>
    <td><CopyableCode code="breadcrumbs" /></td>
    <td><code>array</code></td>
    <td>Analytics events recorded by the analytics SDK during the session.</td>
</tr>
<tr>
    <td><CopyableCode code="browser" /></td>
    <td><code>object</code></td>
    <td>Browser and version. (id: Browser)</td>
</tr>
<tr>
    <td><CopyableCode code="buildStamp" /></td>
    <td><code>string</code></td>
    <td>Metadata provided by the app's build system, including version control repository info.</td>
</tr>
<tr>
    <td><CopyableCode code="bundleOrPackage" /></td>
    <td><code>string</code></td>
    <td>The bundle name for iOS apps or the package name of Android apps. Format: "com.mycompany.myapp".</td>
</tr>
<tr>
    <td><CopyableCode code="crashlyticsSdkVersion" /></td>
    <td><code>string</code></td>
    <td>Crashlytics SDK version.</td>
</tr>
<tr>
    <td><CopyableCode code="customKeys" /></td>
    <td><code>object</code></td>
    <td>Custom keys set by the developer during the session.</td>
</tr>
<tr>
    <td><CopyableCode code="device" /></td>
    <td><code>object</code></td>
    <td>Mobile device metadata. (id: Device)</td>
</tr>
<tr>
    <td><CopyableCode code="deviceOrientation" /></td>
    <td><code>string</code></td>
    <td>Device orientation at the time of the crash (portrait or landscape).</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Apple only. A non-fatal error captured by the iOS SDK and its stacktrace.</td>
</tr>
<tr>
    <td><CopyableCode code="eventId" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. The unique event identifier is assigned during processing.</td>
</tr>
<tr>
    <td><CopyableCode code="eventTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Device timestamp that the event was recorded.</td>
</tr>
<tr>
    <td><CopyableCode code="exceptions" /></td>
    <td><code>array</code></td>
    <td>Android and web only. Exceptions that occurred during this event. Nested exceptions are presented in reverse chronological order, so that the last record is the first exception thrown.</td>
</tr>
<tr>
    <td><CopyableCode code="installationUuid" /></td>
    <td><code>string</code></td>
    <td>Unique identifier for the device-app installation. This field is used to compute the unique number of impacted users.</td>
</tr>
<tr>
    <td><CopyableCode code="issue" /></td>
    <td><code>object</code></td>
    <td>Details for the [Issue] assigned to this [Event]. (id: Issue)</td>
</tr>
<tr>
    <td><CopyableCode code="issueSubtitle" /></td>
    <td><code>string</code></td>
    <td>The subtitle of the issue in which the event was grouped. This is usually a symbol or an exception message.</td>
</tr>
<tr>
    <td><CopyableCode code="issueTitle" /></td>
    <td><code>string</code></td>
    <td>The title of the issue in which the event was grouped. This is usually a source file or method name.</td>
</tr>
<tr>
    <td><CopyableCode code="issueVariant" /></td>
    <td><code>object</code></td>
    <td>A variant is a subgroup of an issue where all events have very similar stack traces. Issues may contain one or more variants. (id: IssueVariant)</td>
</tr>
<tr>
    <td><CopyableCode code="logs" /></td>
    <td><code>array</code></td>
    <td>Log messages recorded by the developer during the session.</td>
</tr>
<tr>
    <td><CopyableCode code="memory" /></td>
    <td><code>object</code></td>
    <td>Mobile device memory usage. (id: Memory)</td>
</tr>
<tr>
    <td><CopyableCode code="operatingSystem" /></td>
    <td><code>object</code></td>
    <td>Operating system and version. (id: OperatingSystem)</td>
</tr>
<tr>
    <td><CopyableCode code="platform" /></td>
    <td><code>string</code></td>
    <td>ANDROID, IOS, or WEB.</td>
</tr>
<tr>
    <td><CopyableCode code="processState" /></td>
    <td><code>string</code></td>
    <td>The state of the app process at the time of the event.</td>
</tr>
<tr>
    <td><CopyableCode code="receivedTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Server timestamp that the event was received by Crashlytics.</td>
</tr>
<tr>
    <td><CopyableCode code="routePath" /></td>
    <td><code>string</code></td>
    <td>Output only. Web only. The route path of the web application when the event occurred, excluding query parameters and fragment.</td>
</tr>
<tr>
    <td><CopyableCode code="sessionId" /></td>
    <td><code>string</code></td>
    <td>Unique identifier for the Firebase session.</td>
</tr>
<tr>
    <td><CopyableCode code="storage" /></td>
    <td><code>object</code></td>
    <td>Mobile device disk/flash usage. (id: Storage)</td>
</tr>
<tr>
    <td><CopyableCode code="threads" /></td>
    <td><code>array</code></td>
    <td>Application threads present at the time the event was recorded. Each contains a stacktrace. One thread will be blamed for the error.</td>
</tr>
<tr>
    <td><CopyableCode code="user" /></td>
    <td><code>object</code></td>
    <td>End user identifiers for the device owner. (id: User)</td>
</tr>
<tr>
    <td><CopyableCode code="version" /></td>
    <td><code>object</code></td>
    <td>Mobile application version. (id: Version)</td>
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
    <td><a href="#batch_get"><CopyableCode code="batch_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a></td>
    <td><a href="#parameter-names"><code>names</code></a>, <a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Fetch a batch of up to 100 events by name.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a></td>
    <td><a href="#parameter-filter.browser.display_names"><code>filter.browser.display_names</code></a>, <a href="#parameter-filter.device.display_names"><code>filter.device.display_names</code></a>, <a href="#parameter-filter.device.form_factors"><code>filter.device.form_factors</code></a>, <a href="#parameter-filter.interval.end_time"><code>filter.interval.end_time</code></a>, <a href="#parameter-filter.interval.start_time"><code>filter.interval.start_time</code></a>, <a href="#parameter-filter.issue.content"><code>filter.issue.content</code></a>, <a href="#parameter-filter.issue.error_types"><code>filter.issue.error_types</code></a>, <a href="#parameter-filter.issue.id"><code>filter.issue.id</code></a>, <a href="#parameter-filter.issue.signals"><code>filter.issue.signals</code></a>, <a href="#parameter-filter.issue.state"><code>filter.issue.state</code></a>, <a href="#parameter-filter.issue.states"><code>filter.issue.states</code></a>, <a href="#parameter-filter.issue.variant_id"><code>filter.issue.variant_id</code></a>, <a href="#parameter-filter.operating_system.display_names"><code>filter.operating_system.display_names</code></a>, <a href="#parameter-filter.version.display_names"><code>filter.version.display_names</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>List the events for an issue matching filter criteria, sorted in descending order by timestamp.</td>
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
<tr id="parameter-names">
    <td><CopyableCode code="names" /></td>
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
<tr id="parameter-read_mask">
    <td><CopyableCode code="read_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: readMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="batch_get"
    values={[
        { label: 'batch_get', value: 'batch_get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="batch_get">

Fetch a batch of up to 100 events by name.

```sql
SELECT
events
FROM firebase.firebasecrashlytics.events
WHERE projects_id = '{{ projects_id }}' -- required
AND apps_id = '{{ apps_id }}' -- required
AND names = '{{ names }}'
AND read_mask = '{{ read_mask }}'
;
```
</TabItem>
<TabItem value="list">

List the events for an issue matching filter criteria, sorted in descending order by timestamp.

```sql
SELECT
name,
appOrientation,
blameFrame,
breadcrumbs,
browser,
buildStamp,
bundleOrPackage,
crashlyticsSdkVersion,
customKeys,
device,
deviceOrientation,
errors,
eventId,
eventTime,
exceptions,
installationUuid,
issue,
issueSubtitle,
issueTitle,
issueVariant,
logs,
memory,
operatingSystem,
platform,
processState,
receivedTime,
routePath,
sessionId,
storage,
threads,
user,
version
FROM firebase.firebasecrashlytics.events
WHERE projects_id = '{{ projects_id }}' -- required
AND apps_id = '{{ apps_id }}' -- required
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
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND read_mask = '{{ read_mask }}'
;
```
</TabItem>
</Tabs>
