--- 
title: software_versions
hide_title: false
hide_table_of_contents: false
keywords:
  - software_versions
  - devicerun
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the software_versions resource in the google devicerun service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>software_versions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="software_versions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.devicerun.software_versions" /></td></tr>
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
    <td>Identifier. Identifies the software version resource. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/softwareVersions/&#123;software_version&#125;`. The &#123;software_version&#125; segment is an opaque, stable string. Clients must not parse it to derive or assume the version.</td>
</tr>
<tr>
    <td><CopyableCode code="androidxTestOrchestratorDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Contains AndroidX Test Orchestrator-specific attributes (set when software_type == ANDROIDX_TEST_ORCHESTRATOR). (id: CatalogAndroidxTestOrchestratorDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Provides a human-readable name for this version, e.g. "AndroidX Test Orchestrator 1.4.1".</td>
</tr>
<tr>
    <td><CopyableCode code="isDefault" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether the system uses this version when a request does not select one explicitly. Exactly one version per `software_type` is the default, and it may change over time.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycle" /></td>
    <td><code>object</code></td>
    <td>Output only. The version lifecycle (maturity stage and removal date). (id: CatalogLifecycle)</td>
</tr>
<tr>
    <td><CopyableCode code="softwareType" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies which software this is a version of. Filter on this field to narrow the collection to a single kind of software, for example `software_type = "ANDROIDX_TEST_ORCHESTRATOR"`. (SOFTWARE_TYPE_UNSPECIFIED, ANDROIDX_TEST_ORCHESTRATOR, XCODE)</td>
</tr>
<tr>
    <td><CopyableCode code="version" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the version identifier, e.g. "1.4.1". Unique within a `software_type`.</td>
</tr>
<tr>
    <td><CopyableCode code="xcodeDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Contains Xcode-specific attributes (set when software_type == XCODE). (id: CatalogXcodeDetails)</td>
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
    <td>Identifier. Identifies the software version resource. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/softwareVersions/&#123;software_version&#125;`. The &#123;software_version&#125; segment is an opaque, stable string. Clients must not parse it to derive or assume the version.</td>
</tr>
<tr>
    <td><CopyableCode code="androidxTestOrchestratorDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Contains AndroidX Test Orchestrator-specific attributes (set when software_type == ANDROIDX_TEST_ORCHESTRATOR). (id: CatalogAndroidxTestOrchestratorDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Provides a human-readable name for this version, e.g. "AndroidX Test Orchestrator 1.4.1".</td>
</tr>
<tr>
    <td><CopyableCode code="isDefault" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether the system uses this version when a request does not select one explicitly. Exactly one version per `software_type` is the default, and it may change over time.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycle" /></td>
    <td><code>object</code></td>
    <td>Output only. The version lifecycle (maturity stage and removal date). (id: CatalogLifecycle)</td>
</tr>
<tr>
    <td><CopyableCode code="softwareType" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies which software this is a version of. Filter on this field to narrow the collection to a single kind of software, for example `software_type = "ANDROIDX_TEST_ORCHESTRATOR"`. (SOFTWARE_TYPE_UNSPECIFIED, ANDROIDX_TEST_ORCHESTRATOR, XCODE)</td>
</tr>
<tr>
    <td><CopyableCode code="version" /></td>
    <td><code>string</code></td>
    <td>Output only. Specifies the version identifier, e.g. "1.4.1". Unique within a `software_type`.</td>
</tr>
<tr>
    <td><CopyableCode code="xcodeDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Contains Xcode-specific attributes (set when software_type == XCODE). (id: CatalogXcodeDetails)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-software_versions_id"><code>software_versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns information about a specific software version.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all software versions.</td>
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
<tr id="parameter-software_versions_id">
    <td><CopyableCode code="software_versions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: softwareVersionsId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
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

Returns information about a specific software version.

```sql
SELECT
name,
androidxTestOrchestratorDetails,
displayName,
isDefault,
lifecycle,
softwareType,
version,
xcodeDetails
FROM google.devicerun.software_versions
WHERE locations_id = '{{ locations_id }}' -- required
AND software_versions_id = '{{ software_versions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all software versions.

```sql
SELECT
name,
androidxTestOrchestratorDetails,
displayName,
isDefault,
lifecycle,
softwareType,
version,
xcodeDetails
FROM google.devicerun.software_versions
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
