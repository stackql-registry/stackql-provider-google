--- 
title: specs_additional_spec_content
hide_title: false
hide_table_of_contents: false
keywords:
  - specs_additional_spec_content
  - apihub
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the specs_additional_spec_content resource in the google apihub service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>specs_additional_spec_content</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="specs_additional_spec_content" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apihub.specs_additional_spec_content" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="fetch_additional_spec_content"
    values={[
        { label: 'fetch_additional_spec_content', value: 'fetch_additional_spec_content' }
    ]}
>
<TabItem value="fetch_additional_spec_content">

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
    <td><CopyableCode code="additionalSpecContent" /></td>
    <td><code>object</code></td>
    <td>The additional spec content for the spec. This contains the metadata and the last update time for the additional spec content. (id: GoogleCloudApihubV1AdditionalSpecContent)</td>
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
    <td><a href="#fetch_additional_spec_content"><CopyableCode code="fetch_additional_spec_content" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-specs_id"><code>specs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-spec_content_type"><code>spec_content_type</code></a></td>
    <td>Fetch additional spec content.</td>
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
<tr id="parameter-apis_id">
    <td><CopyableCode code="apis_id" /></td>
    <td><code>string</code></td>
    <td> (wire: apisId)</td>
</tr>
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
<tr id="parameter-specs_id">
    <td><CopyableCode code="specs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: specsId)</td>
</tr>
<tr id="parameter-versions_id">
    <td><CopyableCode code="versions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: versionsId)</td>
</tr>
<tr id="parameter-spec_content_type">
    <td><CopyableCode code="spec_content_type" /></td>
    <td><code>string</code></td>
    <td> (wire: specContentType)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="fetch_additional_spec_content"
    values={[
        { label: 'fetch_additional_spec_content', value: 'fetch_additional_spec_content' }
    ]}
>
<TabItem value="fetch_additional_spec_content">

Fetch additional spec content.

```sql
SELECT
additionalSpecContent
FROM google.apihub.specs_additional_spec_content
WHERE locations_id = '{{ locations_id }}' -- required
AND apis_id = '{{ apis_id }}' -- required
AND versions_id = '{{ versions_id }}' -- required
AND specs_id = '{{ specs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND spec_content_type = '{{ spec_content_type }}'
;
```
</TabItem>
</Tabs>
