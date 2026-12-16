--- 
title: info_types
hide_title: false
hide_table_of_contents: false
keywords:
  - info_types
  - dlp
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the info_types resource in the google dlp service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>info_types</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="info_types" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dlp.info_types" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_locations_info_types_list"
    values={[
        { label: 'organizations_locations_info_types_list', value: 'organizations_locations_info_types_list' },
        { label: 'projects_locations_info_types_list', value: 'projects_locations_info_types_list' },
        { label: 'locations_info_types_list', value: 'locations_info_types_list' },
        { label: 'info_types_list', value: 'info_types_list' }
    ]}
>
<TabItem value="organizations_locations_info_types_list">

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
    <td><CopyableCode code="infoTypes" /></td>
    <td><code>array</code></td>
    <td>Set of sensitive infoTypes.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_info_types_list">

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
    <td><CopyableCode code="infoTypes" /></td>
    <td><code>array</code></td>
    <td>Set of sensitive infoTypes.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="locations_info_types_list">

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
    <td><CopyableCode code="infoTypes" /></td>
    <td><code>array</code></td>
    <td>Set of sensitive infoTypes.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="info_types_list">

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
    <td><CopyableCode code="infoTypes" /></td>
    <td><code>array</code></td>
    <td>Set of sensitive infoTypes.</td>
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
    <td><a href="#organizations_locations_info_types_list"><CopyableCode code="organizations_locations_info_types_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-language_code"><code>language_code</code></a>, <a href="#parameter-location_id"><code>location_id</code></a></td>
    <td>Returns a list of the sensitive information types that the DLP API supports. See https://docs.cloud.google.com/sensitive-data-protection/docs/infotypes-reference to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_info_types_list"><CopyableCode code="projects_locations_info_types_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-language_code"><code>language_code</code></a>, <a href="#parameter-location_id"><code>location_id</code></a></td>
    <td>Returns a list of the sensitive information types that the DLP API supports. See https://docs.cloud.google.com/sensitive-data-protection/docs/infotypes-reference to learn more.</td>
</tr>
<tr>
    <td><a href="#locations_info_types_list"><CopyableCode code="locations_info_types_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-language_code"><code>language_code</code></a>, <a href="#parameter-location_id"><code>location_id</code></a></td>
    <td>Returns a list of the sensitive information types that the DLP API supports. See https://docs.cloud.google.com/sensitive-data-protection/docs/infotypes-reference to learn more.</td>
</tr>
<tr>
    <td><a href="#info_types_list"><CopyableCode code="info_types_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-language_code"><code>language_code</code></a>, <a href="#parameter-location_id"><code>location_id</code></a>, <a href="#parameter-parent"><code>parent</code></a></td>
    <td>Returns a list of the sensitive information types that the DLP API supports. See https://docs.cloud.google.com/sensitive-data-protection/docs/infotypes-reference to learn more.</td>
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
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-language_code">
    <td><CopyableCode code="language_code" /></td>
    <td><code>string</code></td>
    <td> (wire: languageCode)</td>
</tr>
<tr id="parameter-location_id">
    <td><CopyableCode code="location_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationId)</td>
</tr>
<tr id="parameter-parent">
    <td><CopyableCode code="parent" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_locations_info_types_list"
    values={[
        { label: 'organizations_locations_info_types_list', value: 'organizations_locations_info_types_list' },
        { label: 'projects_locations_info_types_list', value: 'projects_locations_info_types_list' },
        { label: 'locations_info_types_list', value: 'locations_info_types_list' },
        { label: 'info_types_list', value: 'info_types_list' }
    ]}
>
<TabItem value="organizations_locations_info_types_list">

Returns a list of the sensitive information types that the DLP API supports. See https://docs.cloud.google.com/sensitive-data-protection/docs/infotypes-reference to learn more.

```sql
SELECT
infoTypes
FROM google.dlp.info_types
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
AND language_code = '{{ language_code }}'
AND location_id = '{{ location_id }}'
;
```
</TabItem>
<TabItem value="projects_locations_info_types_list">

Returns a list of the sensitive information types that the DLP API supports. See https://docs.cloud.google.com/sensitive-data-protection/docs/infotypes-reference to learn more.

```sql
SELECT
infoTypes
FROM google.dlp.info_types
WHERE projectsId = '{{ projectsId }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
AND language_code = '{{ language_code }}'
AND location_id = '{{ location_id }}'
;
```
</TabItem>
<TabItem value="locations_info_types_list">

Returns a list of the sensitive information types that the DLP API supports. See https://docs.cloud.google.com/sensitive-data-protection/docs/infotypes-reference to learn more.

```sql
SELECT
infoTypes
FROM google.dlp.info_types
WHERE locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
AND language_code = '{{ language_code }}'
AND location_id = '{{ location_id }}'
;
```
</TabItem>
<TabItem value="info_types_list">

Returns a list of the sensitive information types that the DLP API supports. See https://docs.cloud.google.com/sensitive-data-protection/docs/infotypes-reference to learn more.

```sql
SELECT
infoTypes
FROM google.dlp.info_types
WHERE filter = '{{ filter }}'
AND language_code = '{{ language_code }}'
AND location_id = '{{ location_id }}'
AND parent = '{{ parent }}'
;
```
</TabItem>
</Tabs>
